
(function(){
  'use strict';

  // -----------------------------
  // MAPA EDUCACIONAL — MS
  // Custom interface built on the
  // OpenLayers/QGIS2Web export.
  // -----------------------------

  var map = new ol.Map({
    target: 'map',
    renderer: 'canvas',
    layers: [lyr_GoogleSatellite_0],
    view: new ol.View({
      constrainResolution: true,
      maxZoom: 19,
      minZoom: 5
    })
  });

  // Base maps
  var lyr_OpenStreetMap = new ol.layer.Tile({
    title: 'OpenStreetMap',
    visible: false,
    source: new ol.source.OSM()
  });

  map.addLayer(lyr_OpenStreetMap);

  // Fit to the exported MS extent.
  map.getView().fit(
    [-6454248.548354, -2600090.974807, -5881047.413730, -2248685.454865],
    {size: map.getSize(), padding:[90,360,50,30], maxZoom: 9}
  );

  // --------------------------------
  // Helpers
  // --------------------------------
  function esc(v){
    return String(v == null ? '' : v)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function fmt(v, digits){
    if (v == null || v === '' || isNaN(Number(v))) return '—';
    return Number(v).toLocaleString('pt-BR', {
      minimumFractionDigits: digits || 0,
      maximumFractionDigits: digits || 0
    });
  }

  function getSchoolValue(feature, field){
    var v = feature.get(field);
    if (v == null) return '';
    return String(v).trim().toLowerCase();
  }

  // --------------------------------
  // Dynamic school point styles
  // --------------------------------
  var pointStyleMath = function(feature){
    var v = getSchoolValue(feature, 'Metas IDEB Estado — Planilha1_Meta Matemática');
    var fill = v === 'sim' ? '#2563eb' : (v === 'não' ? '#9ca3af' : '#f59e0b');
    return new ol.style.Style({
      image: new ol.style.Circle({
        radius: 6,
        fill: new ol.style.Fill({color: fill}),
        stroke: new ol.style.Stroke({color:'#ffffff', width:1.5})
      })
    });
  };

  var pointStylePort = function(feature){
    var v = getSchoolValue(feature, 'Metas IDEB Estado — Planilha1_Meta Port');
    var fill = v === 'sim' ? '#dc2626' : (v === 'não' ? '#9ca3af' : '#f59e0b');
    return new ol.style.Style({
      image: new ol.style.Circle({
        radius: 6,
        fill: new ol.style.Fill({color: fill}),
        stroke: new ol.style.Stroke({color:'#ffffff', width:1.5})
      })
    });
  };

  lyr_MetadeMatemtica_5.setStyle(pointStyleMath);
  lyr_MetasdePortugus_4.setStyle(pointStylePort);

  // --------------------------------
  // Municipality indicator
  // Renda: mean of sector values
  // PPI: sum of sector values
  // --------------------------------
  var rendaByMun = {};
  var ppiByMun = {};

  json_Renda_1.features.forEach(function(f){
    var p = f.properties || {};
    var id = String(p.CD_MUN || '');
    var v = Number(p.renda);
    if (id && isFinite(v)) {
      if (!rendaByMun[id]) rendaByMun[id] = {sum:0,n:0,name:p.NM_MUN || ''};
      rendaByMun[id].sum += v;
      rendaByMun[id].n += 1;
      if (p.NM_MUN) rendaByMun[id].name = p.NM_MUN;
    }
  });

  json_PPI_2.features.forEach(function(f){
    var p = f.properties || {};
    var id = String(p.CD_MUN || '');
    var v = Number(p.PPI);
    if (id && isFinite(v)) {
      if (!ppiByMun[id]) ppiByMun[id] = {sum:0,n:0,name:p.NM_MUN || ''};
      ppiByMun[id].sum += v;
      ppiByMun[id].n += 1;
      if (p.NM_MUN) ppiByMun[id].name = p.NM_MUN;
    }
  });

  var munFeatures = features_MS_Municipios_2025shp_3.map(function(f){
    var p = f.getProperties();
    var clone = new ol.Feature({geometry:f.getGeometry().clone()});
    Object.keys(p).forEach(function(k){ if(k !== 'geometry') clone.set(k,p[k]); });
    var id = String(p.CD_MUN || '');
    clone.set('Renda_municipio', rendaByMun[id] ? rendaByMun[id].sum/rendaByMun[id].n : null);
    clone.set('PPI_municipio', ppiByMun[id] ? ppiByMun[id].sum : null);
    clone.set('Renda_n_setores', rendaByMun[id] ? rendaByMun[id].n : 0);
    clone.set('PPI_n_setores', ppiByMun[id] ? ppiByMun[id].n : 0);
    return clone;
  });

  var munSource = new ol.source.Vector({features:munFeatures});
  var currentIndicator = 'renda';

  function valuesFor(indicator){
    return munFeatures.map(function(f){
      var v = indicator === 'renda' ? f.get('Renda_municipio') : f.get('PPI_municipio');
      return typeof v === 'number' && isFinite(v) ? v : null;
    }).filter(function(v){return v !== null;});
  }

  function colorScale(t){
    // red/orange/yellow sequential scale
    var stops = ['#b91c1c','#dc2626','#ef6c3b','#f5a24a','#facc15','#fef3c7'];
    var x = Math.max(0,Math.min(1,t))*(stops.length-1);
    var i = Math.floor(x), f = x-i;
    if(i >= stops.length-1) return stops[stops.length-1];
    function hex(s){ return [parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];}
    var a=hex(stops[i]), b=hex(stops[i+1]);
    return 'rgb('+Math.round(a[0]+(b[0]-a[0])*f)+','+Math.round(a[1]+(b[1]-a[1])*f)+','+Math.round(a[2]+(b[2]-a[2])*f)+')';
  }

  function municipalityStyle(feature){
    var v = currentIndicator === 'renda' ? feature.get('Renda_municipio') : feature.get('PPI_municipio');
    var vals = valuesFor(currentIndicator);
    if (v == null || !vals.length) {
      return new ol.style.Style({
        fill:new ol.style.Fill({color:'rgba(148,163,184,0.12)'}),
        stroke:new ol.style.Stroke({color:'#64748b',width:0.8})
      });
    }
    var min=Math.min.apply(null,vals), max=Math.max.apply(null,vals);
    var t = max===min ? 0.5 : (v-min)/(max-min);
    return new ol.style.Style({
      fill:new ol.style.Fill({color:colorScale(t)}),
      stroke:new ol.style.Stroke({color:'rgba(51,65,85,0.75)',width:0.8})
    });
  }

  var municipalityLayer = new ol.layer.Vector({
    source: munSource,
    style: municipalityStyle,
    title: 'Municípios — indicador',
    interactive: true
  });
  map.addLayer(municipalityLayer);

  // Sector layers are retained for data/popup, but hidden from the map
  // because the requested interface colors municipalities.
  lyr_Renda_1.setVisible(false);
  lyr_PPI_2.setVisible(false);

  // School layers
  map.addLayer(lyr_MetadeMatemtica_5);
  map.addLayer(lyr_MetasdePortugus_4);
  lyr_MetadeMatemtica_5.setVisible(true);
  lyr_MetasdePortugus_4.setVisible(false);

  // Put municipalities below schools.
  municipalityLayer.setZIndex(10);
  lyr_MetadeMatemtica_5.setZIndex(20);
  lyr_MetasdePortugus_4.setZIndex(20);

  // --------------------------------
  // UI
  // --------------------------------
  var title = document.createElement('div');
  title.id='map-title';
  title.innerHTML='<div class="eyebrow">NUAD • FADEB/MS</div><div>MAPA EDUCACIONAL — MS</div><small>Indicadores educacionais e territoriais</small>';
  document.body.appendChild(title);

  var panel = document.createElement('aside');
  panel.id='control-panel';
  panel.innerHTML = `
    <div class="panel-head">
      <div>
        <span class="panel-kicker">CONTROLES</span>
        <h2>Visualização</h2>
      </div>
      <button id="close-panel" aria-label="Fechar painel">×</button>
    </div>

    <section>
      <div class="section-label">Indicador dos pontos</div>
      <div class="segmented" id="subject-switch">
        <button data-value="math" class="active">🔘 Matemática</button>
        <button data-value="port">⚪ Português</button>
      </div>
    </section>

    <section>
      <div class="section-label">Indicador dos municípios</div>
      <div class="segmented" id="indicator-switch">
        <button data-value="renda" class="active">🔘 Renda</button>
        <button data-value="ppi">⚪ PPI</button>
      </div>
    </section>

    <section>
      <div class="section-label">Mapa-base</div>
      <div class="basemap-grid">
        <button data-base="sat" class="base-btn active">Google Satellite</button>
        <button data-base="osm" class="base-btn">OpenStreetMap</button>
      </div>
    </section>

    <section class="legend-section">
      <div class="legend-title" id="legend-title">Renda</div>
      <div class="gradient"></div>
      <div class="legend-labels"><span>baixo</span><span>alto</span></div>
      <div class="legend-note" id="legend-note"></div>
    </section>

    <button id="reset-btn" class="reset-btn">↺ Restaurar configurações</button>

    <div class="panel-footer">Clique em uma escola ou município para ver detalhes.</div>
  `;
  document.body.appendChild(panel);

  var openBtn=document.createElement('button');
  openBtn.id='open-panel';
  openBtn.innerHTML='☰';
  openBtn.title='Abrir controles';
  document.body.appendChild(openBtn);

  var popup = document.createElement('div');
  popup.id='custom-popup';
  popup.innerHTML='<button id="popup-close">×</button><div id="popup-body"></div>';
  document.body.appendChild(popup);

  function updateLegend(){
    document.getElementById('legend-title').textContent=currentIndicator==='renda'?'Renda':'PPI';
    var vals=valuesFor(currentIndicator);
    var note=document.getElementById('legend-note');
    if(vals.length){
      note.textContent = currentIndicator==='renda'
        ? 'Média dos setores disponíveis'
        : 'Soma dos setores disponíveis';
    } else note.textContent='Sem dados disponíveis';
  }

  function updateMunicipalityStyles(){
    municipalityLayer.setStyle(municipalityStyle);
    updateLegend();
  }

  function setSubject(value){
    var math=value==='math';
    lyr_MetadeMatemtica_5.setVisible(math);
    lyr_MetasdePortugus_4.setVisible(!math);
    document.querySelectorAll('#subject-switch button').forEach(function(b){
      b.classList.toggle('active', b.dataset.value===value);
    });
  }

  function setIndicator(value){
    currentIndicator=value;
    document.querySelectorAll('#indicator-switch button').forEach(function(b){
      b.classList.toggle('active', b.dataset.value===value);
    });
    updateMunicipalityStyles();
  }

  function setBase(value){
    lyr_GoogleSatellite_0.setVisible(value==='sat');
    lyr_OpenStreetMap.setVisible(value==='osm');
    document.querySelectorAll('.base-btn').forEach(function(b){
      b.classList.toggle('active', b.dataset.base===value);
    });
  }

  document.querySelectorAll('#subject-switch button').forEach(function(b){
    b.onclick=function(){setSubject(b.dataset.value);};
  });
  document.querySelectorAll('#indicator-switch button').forEach(function(b){
    b.onclick=function(){setIndicator(b.dataset.value);};
  });
  document.querySelectorAll('.base-btn').forEach(function(b){
    b.onclick=function(){setBase(b.dataset.base);};
  });

  document.getElementById('reset-btn').onclick=function(){
    setSubject('math'); setIndicator('renda'); setBase('sat');
    map.getView().fit([-6454248.548354, -2600090.974807, -5881047.413730, -2248685.454865],
      {size: map.getSize(), padding:[90,360,50,30], maxZoom:9});
  };

  document.getElementById('close-panel').onclick=function(){
    panel.classList.add('collapsed');
    openBtn.classList.add('visible');
  };
  openBtn.onclick=function(){
    panel.classList.remove('collapsed');
    openBtn.classList.remove('visible');
  };

  document.getElementById('popup-close').onclick=function(){popup.classList.remove('visible');};

  // --------------------------------
  // Popup
  // --------------------------------
  function schoolPopup(f, subject){
    var p=f.getProperties();
    var meta=subject==='math'
      ? p['Metas IDEB Estado — Planilha1_Meta Matemática']
      : p['Metas IDEB Estado — Planilha1_Meta Port'];
    var nota=subject==='math'
      ? p['Metas IDEB Estado — Planilha1_NOT_MAT_2023']
      : p['Metas IDEB Estado — Planilha1_NOT_PORT_2023'];

    return `
      <div class="popup-type">ESCOLA</div>
      <h3>${esc(p.Escola || 'Escola')}</h3>
      <div class="popup-grid">
        <div><b>Município</b><span>${esc(p.Município)}</span></div>
        <div><b>Código INEP</b><span>${esc(p['Código INEP'])}</span></div>
        <div><b>Meta ${subject==='math'?'Matemática':'Português'}</b><span class="pill ${String(meta).toLowerCase()==='sim'?'yes':'no'}">${esc(meta || 'SN')}</span></div>
        <div><b>Nota 2023</b><span>${fmt(nota,2)}</span></div>
        <div class="wide"><b>Endereço</b><span>${esc(p.Endereço)}</span></div>
      </div>`;
  }

  function municipalityPopup(f){
    var p=f.getProperties();
    var r=f.get('Renda_municipio'), pi=f.get('PPI_municipio');
    return `
      <div class="popup-type">MUNICÍPIO</div>
      <h3>${esc(p.NM_MUN)}</h3>
      <div class="popup-grid">
        <div><b>Renda</b><span>${fmt(r,2)}</span></div>
        <div><b>PPI</b><span>${fmt(pi,0)}</span></div>
        <div><b>Setores com renda</b><span>${fmt(f.get('Renda_n_setores'),0)}</span></div>
        <div><b>Setores com PPI</b><span>${fmt(f.get('PPI_n_setores'),0)}</span></div>
      </div>
      <div class="popup-foot">Os indicadores municipais foram calculados a partir dos setores disponíveis no arquivo exportado.</div>`;
  }

  map.on('singleclick', function(evt){
    var hit=false;
    map.forEachFeatureAtPixel(evt.pixel, function(feature, layer){
      if(hit) return;
      if(layer===municipalityLayer){
        document.getElementById('popup-body').innerHTML=municipalityPopup(feature);
        popup.classList.add('visible'); hit=true;
      } else if(layer===lyr_MetadeMatemtica_5 && lyr_MetadeMatemtica_5.getVisible()){
        document.getElementById('popup-body').innerHTML=schoolPopup(feature,'math');
        popup.classList.add('visible'); hit=true;
      } else if(layer===lyr_MetasdePortugus_4 && lyr_MetasdePortugus_4.getVisible()){
        document.getElementById('popup-body').innerHTML=schoolPopup(feature,'port');
        popup.classList.add('visible'); hit=true;
      }
    });
    if(!hit) popup.classList.remove('visible');
  });

  map.on('pointermove', function(evt){
    if(evt.dragging) return;
    var hit=map.hasFeatureAtPixel(evt.pixel, {
      layerFilter:function(layer){
        return layer===municipalityLayer ||
          (layer===lyr_MetadeMatemtica_5 && lyr_MetadeMatemtica_5.getVisible()) ||
          (layer===lyr_MetasdePortugus_4 && lyr_MetasdePortugus_4.getVisible());
      }
    });
    map.getTargetElement().style.cursor=hit?'pointer':'default';
  });

  // Controls for zoom / fullscreen-like experience
  map.addControl(new ol.control.Zoom());
  map.addControl(new ol.control.ScaleLine());

  // Initial state
  updateLegend();
})();
