var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Renda_1 = new ol.format.GeoJSON();
var features_Renda_1 = format_Renda_1.readFeatures(json_Renda_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Renda_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Renda_1.addFeatures(features_Renda_1);
var lyr_Renda_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Renda_1, 
                style: style_Renda_1,
                popuplayertitle: 'Renda',
                interactive: true,
    title: 'Renda<br />\
    <img src="styles/legend/Renda_1_0.png" /> <  -1,20 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_1.png" />  -1,20 Desvio Padrão -  -1,10 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_2.png" />  -1,10 Desvio Padrão -  -1,00 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_3.png" />  -1,00 Desvio Padrão -  -0,90 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_4.png" />  -0,90 Desvio Padrão -  -0,80 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_5.png" />  -0,80 Desvio Padrão -  -0,70 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_6.png" />  -0,70 Desvio Padrão -  -0,60 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_7.png" />  -0,60 Desvio Padrão -  -0,50 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_8.png" />  -0,50 Desvio Padrão -  -0,40 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_9.png" />  -0,40 Desvio Padrão -  -0,30 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_10.png" />  -0,30 Desvio Padrão -  -0,20 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_11.png" />  -0,20 Desvio Padrão -  -0,10 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_12.png" />  -0,10 Desvio Padrão -  0,00 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_13.png" />  0,00 Desvio Padrão -  0,10 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_14.png" />  0,10 Desvio Padrão -  0,20 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_15.png" />  0,20 Desvio Padrão -  0,30 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_16.png" />  0,30 Desvio Padrão -  0,40 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_17.png" />  0,40 Desvio Padrão -  0,50 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_18.png" />  0,50 Desvio Padrão -  0,60 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_19.png" />  0,60 Desvio Padrão -  0,70 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_20.png" />  0,70 Desvio Padrão -  0,80 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_21.png" />  0,80 Desvio Padrão -  0,90 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_22.png" />  0,90 Desvio Padrão -  1,00 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_23.png" />  1,00 Desvio Padrão -  1,10 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_24.png" />  1,10 Desvio Padrão -  1,20 Desvio Padrão<br />\
    <img src="styles/legend/Renda_1_25.png" /> ≥  1,20 Desvio Padrão<br />' });
var format_PPI_2 = new ol.format.GeoJSON();
var features_PPI_2 = format_PPI_2.readFeatures(json_PPI_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPI_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPI_2.addFeatures(features_PPI_2);
var lyr_PPI_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPI_2, 
                style: style_PPI_2,
                popuplayertitle: 'PPI',
                interactive: true,
    title: 'PPI<br />\
    <img src="styles/legend/PPI_2_0.png" /> <  -1,40 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_1.png" />  -1,40 Desvio Padrão -  -1,20 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_2.png" />  -1,20 Desvio Padrão -  -1,00 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_3.png" />  -1,00 Desvio Padrão -  -0,80 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_4.png" />  -0,80 Desvio Padrão -  -0,60 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_5.png" />  -0,60 Desvio Padrão -  -0,40 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_6.png" />  -0,40 Desvio Padrão -  -0,20 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_7.png" />  -0,20 Desvio Padrão -  0,00 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_8.png" />  0,00 Desvio Padrão -  0,20 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_9.png" />  0,20 Desvio Padrão -  0,40 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_10.png" />  0,40 Desvio Padrão -  0,60 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_11.png" />  0,60 Desvio Padrão -  0,80 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_12.png" />  0,80 Desvio Padrão -  1,00 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_13.png" />  1,00 Desvio Padrão -  1,20 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_14.png" />  1,20 Desvio Padrão -  1,40 Desvio Padrão<br />\
    <img src="styles/legend/PPI_2_15.png" /> ≥  1,40 Desvio Padrão<br />' });
var format_MS_Municipios_2025shp_3 = new ol.format.GeoJSON();
var features_MS_Municipios_2025shp_3 = format_MS_Municipios_2025shp_3.readFeatures(json_MS_Municipios_2025shp_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MS_Municipios_2025shp_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MS_Municipios_2025shp_3.addFeatures(features_MS_Municipios_2025shp_3);
var lyr_MS_Municipios_2025shp_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MS_Municipios_2025shp_3, 
                style: style_MS_Municipios_2025shp_3,
                popuplayertitle: 'MS_Municipios_2025.shp',
                interactive: true,
                title: '<img src="styles/legend/MS_Municipios_2025shp_3.png" /> MS_Municipios_2025.shp'
            });
var format_MetasdePortugus_4 = new ol.format.GeoJSON();
var features_MetasdePortugus_4 = format_MetasdePortugus_4.readFeatures(json_MetasdePortugus_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MetasdePortugus_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MetasdePortugus_4.addFeatures(features_MetasdePortugus_4);
var lyr_MetasdePortugus_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MetasdePortugus_4, 
                style: style_MetasdePortugus_4,
                popuplayertitle: 'Metas de Português',
                interactive: true,
    title: 'Metas de Português<br />\
    <img src="styles/legend/MetasdePortugus_4_0.png" /> não<br />\
    <img src="styles/legend/MetasdePortugus_4_1.png" /> sim<br />\
    <img src="styles/legend/MetasdePortugus_4_2.png" /> SN<br />\
    <img src="styles/legend/MetasdePortugus_4_3.png" /> <br />' });
var format_MetadeMatemtica_5 = new ol.format.GeoJSON();
var features_MetadeMatemtica_5 = format_MetadeMatemtica_5.readFeatures(json_MetadeMatemtica_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MetadeMatemtica_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MetadeMatemtica_5.addFeatures(features_MetadeMatemtica_5);
var lyr_MetadeMatemtica_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MetadeMatemtica_5, 
                style: style_MetadeMatemtica_5,
                popuplayertitle: 'Meta de Matemática',
                interactive: true,
    title: 'Meta de Matemática<br />\
    <img src="styles/legend/MetadeMatemtica_5_0.png" /> não<br />\
    <img src="styles/legend/MetadeMatemtica_5_1.png" /> sim<br />\
    <img src="styles/legend/MetadeMatemtica_5_2.png" /> SN<br />\
    <img src="styles/legend/MetadeMatemtica_5_3.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Renda_1.setVisible(true);lyr_PPI_2.setVisible(true);lyr_MS_Municipios_2025shp_3.setVisible(true);lyr_MetasdePortugus_4.setVisible(true);lyr_MetadeMatemtica_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Renda_1,lyr_PPI_2,lyr_MS_Municipios_2025shp_3,lyr_MetasdePortugus_4,lyr_MetadeMatemtica_5];
lyr_Renda_1.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'CD_SIT': 'CD_SIT', 'CD_TIPO': 'CD_TIPO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_DIST': 'CD_DIST', 'NM_DIST': 'NM_DIST', 'CD_SUBDIST': 'CD_SUBDIST', 'NM_SUBDIST': 'NM_SUBDIST', 'CD_BAIRRO': 'CD_BAIRRO', 'NM_BAIRRO': 'NM_BAIRRO', 'CD_NU': 'CD_NU', 'NM_NU': 'NM_NU', 'CD_FCU': 'CD_FCU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'Agregados_por_setores_renda_responsavel_BR_V06001': 'Agregados_por_setores_renda_responsavel_BR_V06001', 'Agregados_por_setores_renda_responsavel_BR_V06002': 'Agregados_por_setores_renda_responsavel_BR_V06002', 'Agregados_por_setores_renda_responsavel_BR_V06003': 'Agregados_por_setores_renda_responsavel_BR_V06003', 'Agregados_por_setores_renda_responsavel_BR_V06004': 'Agregados_por_setores_renda_responsavel_BR_V06004', 'Agregados_por_setores_renda_responsavel_BR_V06005': 'Agregados_por_setores_renda_responsavel_BR_V06005', 'renda': 'renda', });
lyr_PPI_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'CD_SIT': 'CD_SIT', 'CD_TIPO': 'CD_TIPO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_DIST': 'CD_DIST', 'NM_DIST': 'NM_DIST', 'CD_SUBDIST': 'CD_SUBDIST', 'NM_SUBDIST': 'NM_SUBDIST', 'CD_BAIRRO': 'CD_BAIRRO', 'NM_BAIRRO': 'NM_BAIRRO', 'CD_NU': 'CD_NU', 'NM_NU': 'NM_NU', 'CD_FCU': 'CD_FCU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'V0001': 'V0001_Total de pessoas_Básico', 'V0002': 'V0002_Total de Domicílios (DPPO + DPPV + DPPUO + DPIO + DCCM + DCSM)_Básico', 'V0003': 'V0003_Total de Domicílios Particulares (DPPO + DPPV + DPPUO + DPIO)_Básico', 'V0004': 'V0004_Total de Domicílios Coletivos (DCCM + DCSM)_Básico', 'V0005': 'V0005_Média de moradores em Domicílios Particulares Ocupados (Total pessoas em Domicílios Particulares Ocupados / DPPO + DPIO)_Básico', 'V0006': 'V0006_Percentual de Domicílios Particulares Ocupados Imputados (Total DPO imputados / Total DPO)_Básico', 'V0007': 'V0007_Total de Domicílios Particulares Ocupados (DPPO + DPIO)_Básico', 'V01318': 'V01318_Cor ou raça é preta_Cor ou Raça', 'V01320': 'V01320_Cor ou raça é parda_Cor ou Raça', 'V01321': 'V01321_Cor ou raça é indígena_Cor ou Raça', 'PPI': 'PPI', });
lyr_MS_Municipios_2025shp_3.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'AREA_KM2': 'AREA_KM2', });
lyr_MetasdePortugus_4.set('fieldAliases', {'Restrição de Atendimento': 'Restrição de Atendimento', 'Escola': 'Escola', 'Código INEP': 'Código INEP', 'UF': 'UF', 'Município': 'Município', 'Localização': 'Localização', 'Localidade Diferenciada': 'Localidade Diferenciada', 'Categoria Administrativa': 'Categoria Administrativa', 'Endereço': 'Endereço', 'Telefone': 'Telefone', 'Dependência Administrativa': 'Dependência Administrativa', 'Categoria Escola Privada': 'Categoria Escola Privada', 'Conveniada Poder Público': 'Conveniada Poder Público', 'Regulamentação pelo Conselho de Educação': 'Regulamentação pelo Conselho de Educação', 'Porte da Escola': 'Porte da Escola', 'Etapas e Modalidade de Ensino Oferecidas': 'Etapas e Modalidade de Ensino Oferecidas', 'Outras Ofertas Educacionais': 'Outras Ofertas Educacionais', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Metas IDEB Estado — Planilha1_Sigla da UF': 'Metas IDEB Estado — Planilha1_Sigla da UF', 'Metas IDEB Estado — Planilha1_Código do Município': 'Metas IDEB Estado — Planilha1_Código do Município', 'Metas IDEB Estado — Planilha1_Nome do Município': 'Metas IDEB Estado — Planilha1_Nome do Município', 'Metas IDEB Estado — Planilha1_Nome da Escola': 'Metas IDEB Estado — Planilha1_Nome da Escola', 'Metas IDEB Estado — Planilha1_Rede': 'Metas IDEB Estado — Planilha1_Rede', 'Metas IDEB Estado — Planilha1_NOT_MAT_2023': 'Metas IDEB Estado — Planilha1_NOT_MAT_2023', 'Metas IDEB Estado — Planilha1_NOT_PORT_2023': 'Metas IDEB Estado — Planilha1_NOT_PORT_2023', 'Metas IDEB Estado — Planilha1_Meta Port': 'Metas IDEB Estado — Planilha1_Meta Port', 'Metas IDEB Estado — Planilha1_Meta Matemática': 'Metas IDEB Estado — Planilha1_Meta Matemática', });
lyr_MetadeMatemtica_5.set('fieldAliases', {'Restrição de Atendimento': 'Restrição de Atendimento', 'Escola': 'Escola', 'Código INEP': 'Código INEP', 'UF': 'UF', 'Município': 'Município', 'Localização': 'Localização', 'Localidade Diferenciada': 'Localidade Diferenciada', 'Categoria Administrativa': 'Categoria Administrativa', 'Endereço': 'Endereço', 'Telefone': 'Telefone', 'Dependência Administrativa': 'Dependência Administrativa', 'Categoria Escola Privada': 'Categoria Escola Privada', 'Conveniada Poder Público': 'Conveniada Poder Público', 'Regulamentação pelo Conselho de Educação': 'Regulamentação pelo Conselho de Educação', 'Porte da Escola': 'Porte da Escola', 'Etapas e Modalidade de Ensino Oferecidas': 'Etapas e Modalidade de Ensino Oferecidas', 'Outras Ofertas Educacionais': 'Outras Ofertas Educacionais', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Metas IDEB Estado — Planilha1_Sigla da UF': 'Metas IDEB Estado — Planilha1_Sigla da UF', 'Metas IDEB Estado — Planilha1_Código do Município': 'Metas IDEB Estado — Planilha1_Código do Município', 'Metas IDEB Estado — Planilha1_Nome do Município': 'Metas IDEB Estado — Planilha1_Nome do Município', 'Metas IDEB Estado — Planilha1_Nome da Escola': 'Metas IDEB Estado — Planilha1_Nome da Escola', 'Metas IDEB Estado — Planilha1_Rede': 'Metas IDEB Estado — Planilha1_Rede', 'Metas IDEB Estado — Planilha1_NOT_MAT_2023': 'Metas IDEB Estado — Planilha1_NOT_MAT_2023', 'Metas IDEB Estado — Planilha1_NOT_PORT_2023': 'Metas IDEB Estado — Planilha1_NOT_PORT_2023', 'Metas IDEB Estado — Planilha1_Meta Port': 'Metas IDEB Estado — Planilha1_Meta Port', 'Metas IDEB Estado — Planilha1_Meta Matemática': 'Metas IDEB Estado — Planilha1_Meta Matemática', });
lyr_Renda_1.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'CD_SIT': 'TextEdit', 'CD_TIPO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_DIST': 'TextEdit', 'NM_DIST': 'TextEdit', 'CD_SUBDIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'CD_BAIRRO': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'CD_NU': 'TextEdit', 'NM_NU': 'TextEdit', 'CD_FCU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'Agregados_por_setores_renda_responsavel_BR_V06001': 'TextEdit', 'Agregados_por_setores_renda_responsavel_BR_V06002': 'TextEdit', 'Agregados_por_setores_renda_responsavel_BR_V06003': 'TextEdit', 'Agregados_por_setores_renda_responsavel_BR_V06004': 'TextEdit', 'Agregados_por_setores_renda_responsavel_BR_V06005': 'TextEdit', 'renda': 'TextEdit', });
lyr_PPI_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'CD_SIT': 'TextEdit', 'CD_TIPO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_DIST': 'TextEdit', 'NM_DIST': 'TextEdit', 'CD_SUBDIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'CD_BAIRRO': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'CD_NU': 'TextEdit', 'NM_NU': 'TextEdit', 'CD_FCU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'V0001': 'TextEdit', 'V0002': 'TextEdit', 'V0003': 'TextEdit', 'V0004': 'TextEdit', 'V0005': 'TextEdit', 'V0006': 'TextEdit', 'V0007': 'TextEdit', 'V01318': 'TextEdit', 'V01320': 'TextEdit', 'V01321': 'TextEdit', 'PPI': 'Range', });
lyr_MS_Municipios_2025shp_3.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_MetasdePortugus_4.set('fieldImages', {'Restrição de Atendimento': 'TextEdit', 'Escola': 'TextEdit', 'Código INEP': 'Range', 'UF': 'TextEdit', 'Município': 'TextEdit', 'Localização': 'TextEdit', 'Localidade Diferenciada': 'TextEdit', 'Categoria Administrativa': 'TextEdit', 'Endereço': 'TextEdit', 'Telefone': 'TextEdit', 'Dependência Administrativa': 'TextEdit', 'Categoria Escola Privada': 'TextEdit', 'Conveniada Poder Público': 'TextEdit', 'Regulamentação pelo Conselho de Educação': 'TextEdit', 'Porte da Escola': 'TextEdit', 'Etapas e Modalidade de Ensino Oferecidas': 'TextEdit', 'Outras Ofertas Educacionais': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Metas IDEB Estado — Planilha1_Sigla da UF': 'TextEdit', 'Metas IDEB Estado — Planilha1_Código do Município': 'Range', 'Metas IDEB Estado — Planilha1_Nome do Município': 'TextEdit', 'Metas IDEB Estado — Planilha1_Nome da Escola': 'TextEdit', 'Metas IDEB Estado — Planilha1_Rede': 'TextEdit', 'Metas IDEB Estado — Planilha1_NOT_MAT_2023': 'TextEdit', 'Metas IDEB Estado — Planilha1_NOT_PORT_2023': 'TextEdit', 'Metas IDEB Estado — Planilha1_Meta Port': 'TextEdit', 'Metas IDEB Estado — Planilha1_Meta Matemática': 'TextEdit', });
lyr_MetadeMatemtica_5.set('fieldImages', {'Restrição de Atendimento': 'TextEdit', 'Escola': 'TextEdit', 'Código INEP': 'Range', 'UF': 'TextEdit', 'Município': 'TextEdit', 'Localização': 'TextEdit', 'Localidade Diferenciada': 'TextEdit', 'Categoria Administrativa': 'TextEdit', 'Endereço': 'TextEdit', 'Telefone': 'TextEdit', 'Dependência Administrativa': 'TextEdit', 'Categoria Escola Privada': 'TextEdit', 'Conveniada Poder Público': 'TextEdit', 'Regulamentação pelo Conselho de Educação': 'TextEdit', 'Porte da Escola': 'TextEdit', 'Etapas e Modalidade de Ensino Oferecidas': 'TextEdit', 'Outras Ofertas Educacionais': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Metas IDEB Estado — Planilha1_Sigla da UF': 'TextEdit', 'Metas IDEB Estado — Planilha1_Código do Município': 'Range', 'Metas IDEB Estado — Planilha1_Nome do Município': 'TextEdit', 'Metas IDEB Estado — Planilha1_Nome da Escola': 'TextEdit', 'Metas IDEB Estado — Planilha1_Rede': 'TextEdit', 'Metas IDEB Estado — Planilha1_NOT_MAT_2023': 'TextEdit', 'Metas IDEB Estado — Planilha1_NOT_PORT_2023': 'TextEdit', 'Metas IDEB Estado — Planilha1_Meta Port': 'TextEdit', 'Metas IDEB Estado — Planilha1_Meta Matemática': 'TextEdit', });
lyr_Renda_1.set('fieldLabels', {'CD_SETOR': 'no label', 'SITUACAO': 'no label', 'CD_SIT': 'no label', 'CD_TIPO': 'no label', 'AREA_KM2': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'CD_MUN': 'no label', 'NM_MUN': 'no label', 'CD_DIST': 'no label', 'NM_DIST': 'no label', 'CD_SUBDIST': 'no label', 'NM_SUBDIST': 'no label', 'CD_BAIRRO': 'no label', 'NM_BAIRRO': 'no label', 'CD_NU': 'no label', 'NM_NU': 'no label', 'CD_FCU': 'no label', 'NM_FCU': 'no label', 'CD_AGLOM': 'no label', 'NM_AGLOM': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', 'Agregados_por_setores_renda_responsavel_BR_V06001': 'no label', 'Agregados_por_setores_renda_responsavel_BR_V06002': 'no label', 'Agregados_por_setores_renda_responsavel_BR_V06003': 'no label', 'Agregados_por_setores_renda_responsavel_BR_V06004': 'no label', 'Agregados_por_setores_renda_responsavel_BR_V06005': 'no label', 'renda': 'no label', });
lyr_PPI_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'CD_SETOR': 'no label', 'SITUACAO': 'no label', 'CD_SIT': 'no label', 'CD_TIPO': 'no label', 'AREA_KM2': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'CD_MUN': 'no label', 'NM_MUN': 'no label', 'CD_DIST': 'no label', 'NM_DIST': 'no label', 'CD_SUBDIST': 'no label', 'NM_SUBDIST': 'no label', 'CD_BAIRRO': 'no label', 'NM_BAIRRO': 'no label', 'CD_NU': 'no label', 'NM_NU': 'no label', 'CD_FCU': 'no label', 'NM_FCU': 'no label', 'CD_AGLOM': 'no label', 'NM_AGLOM': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', 'V0001': 'no label', 'V0002': 'no label', 'V0003': 'no label', 'V0004': 'no label', 'V0005': 'no label', 'V0006': 'no label', 'V0007': 'no label', 'V01318': 'no label', 'V01320': 'no label', 'V01321': 'no label', 'PPI': 'no label', });
lyr_MS_Municipios_2025shp_3.set('fieldLabels', {'CD_MUN': 'inline label - always visible', 'NM_MUN': 'hidden field', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'SIGLA_UF': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'SIGLA_RG': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', 'AREA_KM2': 'no label', });
lyr_MetasdePortugus_4.set('fieldLabels', {'Restrição de Atendimento': 'no label', 'Escola': 'no label', 'Código INEP': 'no label', 'UF': 'no label', 'Município': 'no label', 'Localização': 'no label', 'Localidade Diferenciada': 'no label', 'Categoria Administrativa': 'no label', 'Endereço': 'no label', 'Telefone': 'no label', 'Dependência Administrativa': 'no label', 'Categoria Escola Privada': 'no label', 'Conveniada Poder Público': 'no label', 'Regulamentação pelo Conselho de Educação': 'no label', 'Porte da Escola': 'no label', 'Etapas e Modalidade de Ensino Oferecidas': 'no label', 'Outras Ofertas Educacionais': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Metas IDEB Estado — Planilha1_Sigla da UF': 'no label', 'Metas IDEB Estado — Planilha1_Código do Município': 'no label', 'Metas IDEB Estado — Planilha1_Nome do Município': 'no label', 'Metas IDEB Estado — Planilha1_Nome da Escola': 'no label', 'Metas IDEB Estado — Planilha1_Rede': 'no label', 'Metas IDEB Estado — Planilha1_NOT_MAT_2023': 'no label', 'Metas IDEB Estado — Planilha1_NOT_PORT_2023': 'no label', 'Metas IDEB Estado — Planilha1_Meta Port': 'no label', 'Metas IDEB Estado — Planilha1_Meta Matemática': 'no label', });
lyr_MetadeMatemtica_5.set('fieldLabels', {'Restrição de Atendimento': 'no label', 'Escola': 'no label', 'Código INEP': 'no label', 'UF': 'no label', 'Município': 'no label', 'Localização': 'no label', 'Localidade Diferenciada': 'no label', 'Categoria Administrativa': 'no label', 'Endereço': 'no label', 'Telefone': 'no label', 'Dependência Administrativa': 'no label', 'Categoria Escola Privada': 'no label', 'Conveniada Poder Público': 'no label', 'Regulamentação pelo Conselho de Educação': 'no label', 'Porte da Escola': 'no label', 'Etapas e Modalidade de Ensino Oferecidas': 'no label', 'Outras Ofertas Educacionais': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Metas IDEB Estado — Planilha1_Sigla da UF': 'no label', 'Metas IDEB Estado — Planilha1_Código do Município': 'no label', 'Metas IDEB Estado — Planilha1_Nome do Município': 'no label', 'Metas IDEB Estado — Planilha1_Nome da Escola': 'no label', 'Metas IDEB Estado — Planilha1_Rede': 'no label', 'Metas IDEB Estado — Planilha1_NOT_MAT_2023': 'no label', 'Metas IDEB Estado — Planilha1_NOT_PORT_2023': 'no label', 'Metas IDEB Estado — Planilha1_Meta Port': 'no label', 'Metas IDEB Estado — Planilha1_Meta Matemática': 'no label', });
lyr_MetadeMatemtica_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});