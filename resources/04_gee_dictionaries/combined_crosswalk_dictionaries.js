var repository = require('users/murrnick/geo-atlas-prod:modules/central_repository');

//aad_macqis_veg_2015
var aad_macqis_veg_2015 = {
  source_id: 2,
  data_id_code: 'aad_macqis_veg_2015',
  dataset_year: 1997,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.aad_macqis_veg_2015,
  band_layer_name: [''],
  in_class_field_name: ['STORAGE_TY', 'VEG_TYPE_N', 'VEG_TYPE_N', 'VEG_TYPE_N', 'VEG_TYPE_N', 'VEG_TYPE_N', 'VEG_TYPE_N', 'VEG_TYPE_N', 'VEG_TYPE_N'],
  in_class_value: ['Lake', 'Closed  vegetation', 'Closed short herb vegetation', 'Closed tall herb vegetation', 'Durvillaea', 'Mire', 'Open short herb vegetation', 'Vegetation complex', 'NA'],
  pixel_value: [93, 158, 41, 163, 121, 75, 41, 41, 164],
  efg_names: ['Small permanent freshwater lakes', 'Muddy shorelines', 'Temperate alpine grasslands and shrublands', 'Coastal shrublands and grasslands', 'Kelp forests', 'Boreal, temperate and montane peat bogs', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Large seabird and pinniped colonies'],
  efg_codes: ['F2.2', 'MT1.2', 'T6.4', 'MT2.1', 'M1.2', 'TF1.6', 'T6.4', 'T6.4', 'MT2.2']
};

//aberuni_wales_eco_2024
var aberuni_wales_eco_2024 = {
  source_id: 181,
  data_id_code: 'aberuni_wales_eco_2024',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.aberuni_wales_eco_2024,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [0, 10, 106, 107, 119, 12, 128, 130, 131, 132, 134, 135, 142, 143, 155, 159, 16, 200, 201, 202, 23, 3, 35, 38, 4, 41, 44, 45, 5, 50, 58, 61, 70, 71, 72, 78, 85, 86, 9, 90],
  pixel_value: [0, 8, 255, 159, 170, 8, 163, 163, 163, 163, 163, 163, 19, 19, 49, 46, 48, 49, 255, 50, 255, 255, 50, 47, 255, 255, 47, 255, 255, 255, 18, 18, 75, 75, 75, 76, 75, 76, 48, 255],
  efg_names: ['No data', 'Deciduous temperate forests', 'Not referable', 'Sandy shorelines', 'Coastal saltmarshes and reedbeds', 'Deciduous temperate forests', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Urban and industrial ecosystems', 'Annual croplands', 'Plantations', 'Urban and industrial ecosystems', 'Not referable', 'Derived semi-natural pastures and old fields', 'Not referable', 'Not referable', 'Derived semi-natural pastures and old fields', 'Sown pastures and fields', 'Not referable', 'Not referable', 'Sown pastures and fields', 'Not referable', 'Not referable', 'Not referable', 'Cool temperate heathlands', 'Cool temperate heathlands', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Plantations', 'Not referable'],
  efg_codes: ['0', 'T2.2', 'NOTREF', 'MT1.3', 'MFT1.3', 'T2.2', 'MT2.1', 'MT2.1', 'MT2.1', 'MT2.1', 'MT2.1', 'MT2.1', 'T3.4', 'T3.4', 'T7.4', 'T7.1', 'T7.3', 'T7.4', 'NOTREF', 'T7.5', 'NOTREF', 'NOTREF', 'T7.5', 'T7.2', 'NOTREF', 'NOTREF', 'T7.2', 'NOTREF', 'NOTREF', 'NOTREF', 'T3.3', 'T3.3', 'TF1.6', 'TF1.6', 'TF1.6', 'TF1.7', 'TF1.6', 'TF1.7', 'T7.3', 'NOTREF']
};

//aca_global_reef_2022
var aca_global_reef_2022 = {
  source_id: 9,
  data_id_code: 'aca_global_reef_2022',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.aca_global_reef_2022,
  band_layer_name: [''],
  in_class_field_name: ['benthic_class_names', 'benthic_class_names', 'benthic_class_names', 'benthic_class_names', 'benthic_class_names', 'benthic_class_names', 'benthic_class_names'],
  in_class_value: [0, 1, 2, 3, 4, 5, 6],
  pixel_value: [0, 255, 255, 255, 255, 122, 255],
  efg_names: ['No data', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Photic coral reefs', 'Not referable'],
  efg_codes: ['0', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'M1.3', 'NOTREF']
};

//airi_seasia_ricepaddy_2019
var airi_seasia_ricepaddy_2019 = {
  source_id: 291,
  data_id_code: 'airi_seasia_ricepaddy_2019',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.airi_seasia_ricepaddy_2019,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code'],
  in_class_value: [0, 255],
  pixel_value: [0, 109],
  efg_names: ['No data', 'Rice paddies'],
  efg_codes: ['0', 'F3.3']
};

//asu_global_seagrass_2026
var asu_global_seagrass_2026 = {
  source_id: 438,
  data_id_code: 'asu_global_seagrass_2026',
  dataset_year: 2024,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.asu_global_seagrass_2026,
  band_layer_name: [''],
  in_class_field_name: ['Raster code'],
  in_class_value: [1],
  pixel_value: [120],
  efg_names: ['Seagrass meadows'],
  efg_codes: ['M1.1']
};

//bas_antarctica_ice_2026
var bas_antarctica_ice_2026 = {
  source_id: 535,
  data_id_code: 'bas_antarctica_ice_2026',
  dataset_year: 2026,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.bas_antarctica_ice_2026,
  band_layer_name: [''],
  in_class_field_name: ['surface', 'surface', 'surface', 'surface'],
  in_class_value: ['ice shelf', 'ice tongue', 'land', 'rumple'],
  pixel_value: [139, 139, 38, 255],
  efg_names: ['Sea ice', 'Sea ice', 'Ice sheets, glaciers and perennial snowfields', 'Not referable'],
  efg_codes: ['M2.5', 'M2.5', 'T6.1', 'NOTREF']
};

//bcc_armenia_eco_2025
var bcc_armenia_eco_2025 = {
  source_id: 327,
  data_id_code: 'bcc_armenia_eco_2025',
  dataset_year: 2023,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.bcc_armenia_eco_2025,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 1001, 12, 13, 14, 15, 16, 18, 2, 20, 21, 22, 25, 3, 31, 32, 33, 34, 35, 36, 37, 39, 4, 41, 43, 44, 5, 6, 7, 8],
  pixel_value: [39, 255, 46, 46, 49, 48, 49, 49, 41, 8, 39, 19, 25, 26, 8, 8, 8, 8, 8, 8, 8, 8, 26, 25, 25, 25, 30, 30, 76, 72],
  efg_names: ['Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Annual croplands', 'Annual croplands', 'Urban and industrial ecosystems', 'Plantations', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Temperate alpine grasslands and shrublands', 'Deciduous temperate forests', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Young rocky pavements, lava flows and screes', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Temperate subhumid grasslands', 'Temperate woodlands', 'Temperate woodlands', 'Temperate woodlands', 'Semi-desert steppe', 'Semi-desert steppe', 'Boreal and temperate fens', 'Permanent marshes'],
  efg_codes: ['T6.2', 'NOTREF', 'T7.1', 'T7.1', 'T7.4', 'T7.3', 'T7.4', 'T7.4', 'T6.4', 'T2.2', 'T6.2', 'T3.4', 'T4.4', 'T4.5', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T4.5', 'T4.4', 'T4.4', 'T4.4', 'T5.1', 'T5.1', 'TF1.7', 'TF1.3']
};

//bnetd_cotedivoire_lcov_2020
var bnetd_cotedivoire_lcov_2020 = {
  source_id: 394,
  data_id_code: 'bnetd_cotedivoire_lcov_2020',
  dataset_year: 2023,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.bnetd_cotedivoire_lcov_2020,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 2, 20, 21, 22, 23, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [255, 48, 48, 48, 48, 48, 255, 255, 255, 255, 255, 255, 73, 49, 19, 255, 255, 255, 169, 48, 70, 48, 48],
  efg_names: ['Not referable', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Seasonal floodplain marshes', 'Urban and industrial ecosystems', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Not referable', 'Not referable', 'Intertidal forests and shrublands', 'Plantations', 'Tropical flooded forests and peat forests', 'Plantations', 'Plantations'],
  efg_codes: ['NOTREF', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'TF1.4', 'T7.4', 'T3.4', 'NOTREF', 'NOTREF', 'NOTREF', 'MFT1.2', 'T7.3', 'TF1.1', 'T7.3', 'T7.3']
};

//cambridge_global_saltmarsh_2023
var cambridge_global_saltmarsh_2023 = {
  source_id: 16,
  data_id_code: 'cambridge_global_saltmarsh_2023',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.cambridge_global_saltmarsh_2023,
  band_layer_name: [''],
  in_class_field_name: ['Raster code'],
  in_class_value: [1],
  pixel_value: [170],
  efg_names: ['Coastal saltmarshes and reedbeds'],
  efg_codes: ['MFT1.3']
};

//cas_global_rice_2026
var cas_global_rice_2026 = {
  source_id: 395,
  data_id_code: 'cas_global_rice_2026',
  dataset_year: 2024,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.cas_global_rice_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code'],
  in_class_value: [1],
  pixel_value: [109],
  efg_names: ['Rice paddies'],
  efg_codes: ['F3.3']
};

//cbs_neth_eco_2022
var cbs_neth_eco_2022 = {
  source_id: 68,
  data_id_code: 'cbs_neth_eco_2022',
  dataset_year: 2022,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.cbs_neth_eco_2022,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [0, 1011, 1012, 1021, 1022, 111, 112, 121, 21, 22, 23, 24, 31, 32, 41, 42, 43, 51, 52, 71, 72, 81, 91],
  pixel_value: [0, 49, 49, 49, 49, 255, 170, 255, 46, 46, 48, 46, 47, 50, 8, 8, 8, 18, 18, 75, 76, 82, 93],
  efg_names: ['No data', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Not referable', 'Coastal saltmarshes and reedbeds', 'Not referable', 'Annual croplands', 'Annual croplands', 'Plantations', 'Annual croplands', 'Sown pastures and fields', 'Derived semi-natural pastures and old fields', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Cool temperate heathlands', 'Cool temperate heathlands', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Permanent lowland rivers', 'Small permanent freshwater lakes'],
  efg_codes: ['0', 'T7.4', 'T7.4', 'T7.4', 'T7.4', 'NOTREF', 'MFT1.3', 'NOTREF', 'T7.1', 'T7.1', 'T7.3', 'T7.1', 'T7.2', 'T7.5', 'T2.2', 'T2.2', 'T2.2', 'T3.3', 'T3.3', 'TF1.6', 'TF1.7', 'F1.2', 'F2.2']
};

//cdv_global_palm_2024
var cdv_global_palm_2024 = {
  source_id: 90,
  data_id_code: 'cdv_global_palm_2024',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.cdv_global_palm_2024,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code'],
  in_class_value: [0, 1, 2],
  pixel_value: [0, 48, 48],
  efg_names: ['No data', 'Plantations', 'Plantations'],
  efg_codes: ['0', 'T7.3', 'T7.3']
};

//creaf_global_plantation_2023
var creaf_global_plantation_2023 = {
  source_id: 342,
  data_id_code: 'creaf_global_plantation_2023',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.creaf_global_plantation_2023,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code'],
  in_class_value: [0, 1],
  pixel_value: [0, 48],
  efg_names: ['No data', 'Plantations'],
  efg_codes: ['0', 'T7.3']
};

//csiro_aus_eco_2025
var csiro_aus_eco_2025 = {
  source_id: 251,
  data_id_code: 'csiro_aus_eco_2025',
  dataset_year: 2021,
  vector_raster: null,
  ee_asset_id: repository.data_catalogue.csiro_aus_eco_2025,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'Ecosystem_'],
  in_class_value: ['1', '10', '100', '101', '11', '12', '13', '14', '15', '16', '17', '18', '19', '2', '20', '21', '22', '23', '24', '25', '255', '26', '27', '28', '29', '3', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '4', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '5', '50', '51', '52', '53', '54', '55', '56', '57', '58', '59', '6', '60', '61', '62', '63', '64', '65', '66', '67', '68', '69', '7', '70', '71', '72', '73', '74', '75', '76', '77', '78', '79', '8', '80', '81', '82', '83', '84', '85', '86', '87', '88', '89', '9', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99', 'F2.8 Artesian springs and oases'],
  pixel_value: [81, 94, 154, 155, 95, 96, 97, 98, 99, 100, 101, 107, 108, 82, 109, 110, 111, 115, 116, 117, 255, 168, 169, 170, 157, 83, 158, 159, 160, 163, 164, 166, 1, 2, 3, 4, 84, 7, 8, 9, 10, 11, 12, 16, 17, 18, 19, 85, 22, 23, 24, 25, 26, 30, 31, 32, 33, 34, 86, 255, 38, 39, 40, 41, 42, 46, 47, 48, 49, 87, 50, 70, 71, 72, 73, 74, 75, 76, 120, 121, 92, 122, 123, 124, 125, 126, 127, 128, 129, 135, 136, 93, 137, 138, 139, 143, 144, 145, 146, 147, 148, 149, 99],
  efg_names: ['Permanent upland streams', 'Seasonal freshwater lakes', 'Submerged artificial structures', 'Marine aquafarms', 'Freeze-thaw freshwater lakes', 'Ephemeral freshwater lakes', 'Permanent salt and soda lakes', 'Ephemeral salt lakes', 'Artesian springs and oases', 'Geothermal pools and wetlands', 'Subglacial lakes', 'Large reservoirs', 'Constructed lacustrine wetlands', 'Permanent lowland rivers', 'Rice paddies', 'Freshwater aquafarms', 'Canals, ditches and drains', 'Deepwater coastal inlets', 'Permanently open riverine estuaries and bays', 'Intermittently closed and open lakes and lagoons', 'Not referable', 'Coastal river deltas', 'Intertidal forests and shrublands', 'Coastal saltmarshes and reedbeds', 'Rocky shorelines', 'Freeze-thaw rivers and streams', 'Muddy shorelines', 'Sandy shorelines', 'Boulder and cobble shores', 'Coastal shrublands and grasslands', 'Large seabird and pinniped colonies', 'Artificial shorelines', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical montane rainforests', 'Tropical heath forests', 'Seasonal upland streams', 'Boreal and temperate high montane forests and woodlands', 'Deciduous temperate forests', 'Oceanic cool temperate rainforests', 'Warm temperate laurophyll forests', 'Temperate pyric humid forests', 'Temperate pyric sclerophyll forests and woodlands', 'Seasonally dry tropical shrublands', 'Seasonally dry temperate heath and shrublands', 'Cool temperate heathlands', 'Young rocky pavements, lava flows and screes', 'Seasonal lowland rivers', 'Trophic savannas', 'Pyric tussock savannas', 'Hummock savannas', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Semi-desert steppe', 'Succulent or Thorny deserts and semi-deserts', 'Sclerophyll hot deserts and semi-deserts', 'Cool deserts and semi-deserts', 'Hyper-arid deserts', 'Episodic arid rivers', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Temperate alpine grasslands and shrublands', 'Tropical alpine grasslands and herbfields', 'Annual croplands', 'Sown pastures and fields', 'Plantations', 'Urban and industrial ecosystems', 'Large lowland rivers', 'Derived semi-natural pastures and old fields', 'Tropical flooded forests and peat forests', 'Subtropical/temperate forested wetlands', 'Permanent marshes', 'Seasonal floodplain marshes', 'Episodic arid floodplains', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Seagrass meadows', 'Kelp forests', 'Large permanent freshwater lakes', 'Photic coral reefs', 'Shellfish beds and reefs', 'Photo-limited marine animal forests', 'Subtidal rocky reefs', 'Subtidal sand beds', 'Subtidal mud plains', 'Upwelling zones', 'Rhodolith/Maërl beds', 'Epipelagic ocean waters', 'Mesopelagic ocean water', 'Small permanent freshwater lakes', 'Bathypelagic ocean waters', 'Abyssopelagic ocean waters', 'Sea ice', 'Continental and island slopes', 'Submarine canyons', 'Abyssal plains', 'Seamounts, ridges and plateaus', 'Deepwater biogenic beds', 'Hadal trenches and troughs', 'Chemosynthetic-based-ecosystems (CBE)', 'Artesian springs and oases'],
  efg_codes: ['F1.1', 'F2.3', 'M4.1', 'M4.2', 'F2.4', 'F2.5', 'F2.6', 'F2.7', 'F2.8', 'F2.9', 'F2.10', 'F3.1', 'F3.2', 'F1.2', 'F3.3', 'F3.4', 'F3.5', 'FM1.1', 'FM1.2', 'FM1.3', 'NOTREF', 'MFT1.1', 'MFT1.2', 'MFT1.3', 'MT1.1', 'F1.3', 'MT1.2', 'MT1.3', 'MT1.4', 'MT2.1', 'MT2.2', 'MT3.1', 'T1.1', 'T1.2', 'T1.3', 'T1.4', 'F1.4', 'T2.1', 'T2.2', 'T2.3', 'T2.4', 'T2.5', 'T2.6', 'T3.1', 'T3.2', 'T3.3', 'T3.4', 'F1.5', 'T4.1', 'T4.2', 'T4.3', 'T4.4', 'T4.5', 'T5.1', 'T5.2', 'T5.3', 'T5.4', 'T5.5', 'F1.6', 'NOTREF', 'T6.1', 'T6.2', 'T6.3', 'T6.4', 'T6.5', 'T7.1', 'T7.2', 'T7.3', 'T7.4', 'F1.7', 'T7.5', 'TF1.1', 'TF1.2', 'TF1.3', 'TF1.4', 'TF1.5', 'TF1.6', 'TF1.7', 'M1.1', 'M1.2', 'F2.1', 'M1.3', 'M1.4', 'M1.5', 'M1.6', 'M1.7', 'M1.8', 'M1.9', 'M1.10', 'M2.1', 'M2.2', 'F2.2', 'M2.3', 'M2.4', 'M2.5', 'M3.1', 'M3.2', 'M3.3', 'M3.4', 'M3.5', 'M3.6', 'M3.7', 'F2.8']
};

//cu_global_lcov_2024
var cu_global_lcov_2024 = {
  source_id: 293,
  data_id_code: 'cu_global_lcov_2024',
  dataset_year: 2022,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.cu_global_lcov_2024,
  band_layer_name: [''],
  in_class_field_name: ['Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value'],
  in_class_value: [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6],
  pixel_value: [169, 255, 155, 255, 255, 0, 169, 73, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 110, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 155, 255, 255, 0, 169, 255, 110, 255, 255, 0],
  efg_names: ['Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Seasonal floodplain marshes', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Freshwater aquafarms', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Marine aquafarms', 'Not referable', 'Not referable', 'No data', 'Intertidal forests and shrublands', 'Not referable', 'Freshwater aquafarms', 'Not referable', 'Not referable', 'No data'],
  efg_codes: ['MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'TF1.4', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'F3.4', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'M4.2', 'NOTREF', 'NOTREF', '0', 'MFT1.2', 'NOTREF', 'F3.4', 'NOTREF', 'NOTREF', '0']
};

//cuni_global_tcrop_2026
var cuni_global_tcrop_2026 = {
  source_id: 432,
  data_id_code: 'cuni_global_tcrop_2026',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.cuni_global_tcrop_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code'],
  in_class_value: [0, 1, 2],
  pixel_value: [0, 0, 48],
  efg_names: ['No data', 'No data', 'Plantations'],
  efg_codes: ['0', '0', 'T7.3']
};

//dea_botsw_eco_2022
var dea_botsw_eco_2022 = {
  source_id: 143,
  data_id_code: 'dea_botsw_eco_2022',
  dataset_year: 2021,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.dea_botsw_eco_2022,
  band_layer_name: [''],
  in_class_field_name: ['MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode', 'MBPCode'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 2, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 7, 70, 71, 72, 73, 8, 9],
  pixel_value: [23, 74, 23, 22, 22, 22, 22, 22, 22, 22, 74, 74, 74, 74, 74, 74, 98, 98, 23, 22, 23, 74, 22, 74, 74, 22, 22, 74, 74, 74, 22, 22, 22, 22, 22, 22, 23, 23, 74, 23, 23, 22, 22, 23, 22, 22, 22, 22, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 23, 23, 22, 74, 74, 74, 74, 73, 74, 74, 74, 74, 23],
  efg_names: ['Pyric tussock savannas', 'Episodic arid floodplains', 'Pyric tussock savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Pyric tussock savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Episodic arid floodplains', 'Trophic savannas', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Trophic savannas', 'Trophic savannas', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Episodic arid floodplains', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Seasonal floodplain marshes', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Pyric tussock savannas'],
  efg_codes: ['T4.2', 'TF1.5', 'T4.2', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'F2.7', 'F2.7', 'T4.2', 'T4.1', 'T4.2', 'TF1.5', 'T4.1', 'TF1.5', 'TF1.5', 'T4.1', 'T4.1', 'TF1.5', 'TF1.5', 'TF1.5', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.2', 'T4.2', 'TF1.5', 'T4.2', 'T4.2', 'T4.1', 'T4.1', 'T4.2', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'T4.2', 'T4.2', 'T4.1', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.4', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'T4.2']
};

//des_qld_veg_2021
var des_qld_veg_2021 = {
  source_id: 8,
  data_id_code: 'des_qld_veg_2021',
  dataset_year: 2021,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.des_qld_veg_2021,
  band_layer_name: [''],
  in_class_field_name: ['DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M', 'DBVG1M'],
  in_class_value: ['10a', '10b', '11a', '11b', '11c', '12a', '12b', '13a', '13b', '13c', '13d', '14a', '14b', '14c', '14d', '15a', '15b', '16a', '16b', '16c', '16d', '17a', '17b', '17c', '18a', '18b', '18c', '18d', '19a', '19b', '19c', '19d', '1a', '1b', '20a', '21a', '21b', '22a', '22b', '22c', '23a', '23b', '24a', '24b', '25a', '26a', '27a', '27b', '27c', '28a', '28b', '28c', '28d', '28e', '29a', '29b', '2a', '2b', '2c', '2d', '30a', '30b', '31a', '31b', '32a', '32b', '33a', '33b', '34a', '34b', '34c', '34d', '34e', '34f', '34g', '35a', '35b', '3a', '4a', '4b', '5a', '5b', '5c', '5d', '6a', '6b', '7a', '7b', '8a', '8b', '9a', '9b', '9c', '9d', '9e', '9f', '9g', '9h', 'non-remnant', 'plantation', 'water'],
  pixel_value: [23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 12, 25, 71, 23, 74, 73, 23, 24, 24, 23, 23, 23, 23, 24, 24, 24, 24, 1, 1, 23, 23, 23, 71, 71, 71, 32, 32, 32, 32, 2, 32, 23, 23, 23, 163, 163, 255, 163, 16, 16, 16, 1, 2, 2, 2, 25, 25, 30, 30, 73, 73, 32, 32, 98, 96, 73, 73, 99, 75, 74, 169, 170, 2, 70, 70, 2, 1, 1, 2, 3, 1, 2, 2, 11, 11, 11, 23, 23, 23, 23, 11, 12, 23, 255, 48, 255],
  efg_names: ['Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Hummock savannas', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate woodlands', 'Subtropical/temperate forested wetlands', 'Pyric tussock savannas', 'Episodic arid floodplains', 'Seasonal floodplain marshes', 'Pyric tussock savannas', 'Hummock savannas', 'Hummock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Hummock savannas', 'Hummock savannas', 'Hummock savannas', 'Hummock savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Sclerophyll hot deserts and semi-deserts', 'Sclerophyll hot deserts and semi-deserts', 'Sclerophyll hot deserts and semi-deserts', 'Sclerophyll hot deserts and semi-deserts', 'Tropical/Subtropical dry forests and thickets', 'Sclerophyll hot deserts and semi-deserts', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Not referable', 'Coastal shrublands and grasslands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Temperate woodlands', 'Temperate woodlands', 'Semi-desert steppe', 'Semi-desert steppe', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Sclerophyll hot deserts and semi-deserts', 'Sclerophyll hot deserts and semi-deserts', 'Ephemeral salt lakes', 'Ephemeral freshwater lakes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Artesian springs and oases', 'Boreal, temperate and montane peat bogs', 'Episodic arid floodplains', 'Intertidal forests and shrublands', 'Coastal saltmarshes and reedbeds', 'Tropical/Subtropical dry forests and thickets', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Temperate pyric humid forests', 'Temperate pyric humid forests', 'Temperate pyric humid forests', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Temperate pyric humid forests', 'Temperate pyric sclerophyll forests and woodlands', 'Pyric tussock savannas', 'Not referable', 'Plantations', 'Not referable'],
  efg_codes: ['T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.3', 'T2.6', 'T4.4', 'TF1.2', 'T4.2', 'TF1.5', 'TF1.4', 'T4.2', 'T4.3', 'T4.3', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.3', 'T4.3', 'T4.3', 'T4.3', 'T1.1', 'T1.1', 'T4.2', 'T4.2', 'T4.2', 'TF1.2', 'TF1.2', 'TF1.2', 'T5.3', 'T5.3', 'T5.3', 'T5.3', 'T1.2', 'T5.3', 'T4.2', 'T4.2', 'T4.2', 'MT2.1', 'MT2.1', 'NOTREF', 'MT2.1', 'T3.1', 'T3.1', 'T3.1', 'T1.1', 'T1.2', 'T1.2', 'T1.2', 'T4.4', 'T4.4', 'T5.1', 'T5.1', 'TF1.4', 'TF1.4', 'T5.3', 'T5.3', 'F2.7', 'F2.5', 'TF1.4', 'TF1.4', 'F2.8', 'TF1.6', 'TF1.5', 'MFT1.2', 'MFT1.3', 'T1.2', 'TF1.1', 'TF1.1', 'T1.2', 'T1.1', 'T1.1', 'T1.2', 'T1.3', 'T1.1', 'T1.2', 'T1.2', 'T2.5', 'T2.5', 'T2.5', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T2.5', 'T2.6', 'T4.2', 'NOTREF', 'T7.3', 'NOTREF']
};

//destatis_germ_eco_2021
var destatis_germ_eco_2021 = {
  source_id: 152,
  data_id_code: 'destatis_germ_eco_2021',
  dataset_year: 2018,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.destatis_germ_eco_2021,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [0, 1, 10, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 11, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 12, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 13, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 14, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 15, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 16, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 17, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 18, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 19, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 2, 20, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 21, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 22, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 23, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 24, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 25, 250, 251, 252, 253, 254, 255, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 7, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 8, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 9, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99],
  pixel_value: [0, 49, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 46, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 47, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 0, 0, 0, 0, 0, 0, 7, 75, 71, 8, 49, 7, 75, 7, 7, 75, 8, 48, 8, 8, 18, 49, 41, 18, 72, 75, 75, 76, 170, 255, 159, 159, 49, 19, 19, 39, 38, 41, 163, 82, 82, 82, 82, 49, 92, 92, 107, 93, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  efg_names: ['No data', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Annual croplands', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Annual croplands', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Plantations', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'Plantations', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Plantations', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Plantations', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Plantations', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Sown pastures and fields', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Not referable', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Boreal and temperate high montane forests and woodlands', 'Boreal, temperate and montane peat bogs', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Urban and industrial ecosystems', 'Boreal and temperate high montane forests and woodlands', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal, temperate and montane peat bogs', 'Deciduous temperate forests', 'Plantations', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Cool temperate heathlands', 'Urban and industrial ecosystems', 'Temperate alpine grasslands and shrublands', 'Cool temperate heathlands', 'Permanent marshes', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Coastal saltmarshes and reedbeds', 'Not referable', 'Sandy shorelines', 'Sandy shorelines', 'Urban and industrial ecosystems', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Ice sheets, glaciers and perennial snowfields', 'Temperate alpine grasslands and shrublands', 'Coastal shrublands and grasslands', 'Permanent lowland rivers', 'Permanent lowland rivers', 'Permanent lowland rivers', 'Permanent lowland rivers', 'Urban and industrial ecosystems', 'Large permanent freshwater lakes', 'Large permanent freshwater lakes', 'Large reservoirs', 'Small permanent freshwater lakes', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data'],
  efg_codes: ['0', 'T7.4', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.3', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', 'T7.3', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.3', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.3', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.3', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'NOTREF', '0', '0', '0', '0', '0', '0', 'T2.1', 'TF1.6', 'TF1.2', 'T2.2', 'T7.4', 'T2.1', 'TF1.6', 'T2.1', 'T2.1', 'TF1.6', 'T2.2', 'T7.3', 'T2.2', 'T2.2', 'T3.3', 'T7.4', 'T6.4', 'T3.3', 'TF1.3', 'TF1.6', 'TF1.6', 'TF1.7', 'MFT1.3', 'NOTREF', 'MT1.3', 'MT1.3', 'T7.4', 'T3.4', 'T3.4', 'T6.2', 'T6.1', 'T6.4', 'MT2.1', 'F1.2', 'F1.2', 'F1.2', 'F1.2', 'T7.4', 'F2.1', 'F2.1', 'F3.1', 'F2.2', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0']
};

//drtmth_global_rivermine_2023
var drtmth_global_rivermine_2023 = {
  source_id: 434,
  data_id_code: 'drtmth_global_rivermine_2023',
  dataset_year: 2023,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.drtmth_global_rivermine_2023,
  band_layer_name: [''],
  in_class_field_name: ['class'],
  in_class_value: [1],
  pixel_value: [108],
  efg_names: ['Constructed lacustrine wetlands'],
  efg_codes: ['F3.2']
};

//ecnu_global_owt_2020
var ecnu_global_owt_2020 = {
  source_id: 397,
  data_id_code: 'ecnu_global_owt_2020',
  dataset_year: null,
  vector_raster: null,
  ee_asset_id: repository.data_catalogue.ecnu_global_owt_2020,
  band_layer_name: [''],
  in_class_field_name: ['class'],
  in_class_value: [1],
  pixel_value: [154],
  efg_names: ['Submerged artificial structures'],
  efg_codes: ['M4.1']
};

//entc_eswatini_eco_2025
var entc_eswatini_eco_2025 = {
  source_id: 257,
  data_id_code: 'entc_eswatini_eco_2025',
  dataset_year: null,
  vector_raster: null,
  ee_asset_id: repository.data_catalogue.entc_eswatini_eco_2025,
  band_layer_name: [''],
  in_class_field_name: ['NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA'],
  in_class_value: [1, 10, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [48, 26, 46, 49, 107, 108, 2, 10, 22, 23],
  efg_names: ['Plantations', 'Temperate subhumid grasslands', 'Annual croplands', 'Urban and industrial ecosystems', 'Large reservoirs', 'Constructed lacustrine wetlands', 'Tropical/Subtropical dry forests and thickets', 'Warm temperate laurophyll forests', 'Trophic savannas', 'Pyric tussock savannas'],
  efg_codes: ['T7.3', 'T4.5', 'T7.1', 'T7.4', 'F3.1', 'F3.2', 'T1.2', 'T2.4', 'T4.1', 'T4.2']
};

//ethzurich_regionalafrica_plant_2023
var ethzurich_regionalafrica_plant_2023 = {
  source_id: 340,
  data_id_code: 'ethzurich_regionalafrica_plant_2023',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.ethzurich_regionalafrica_plant_2023,
  band_layer_name: [''],
  in_class_field_name: ['b1'],
  in_class_value: [1],
  pixel_value: [48],
  efg_names: ['Plantations'],
  efg_codes: ['T7.3']
};

//gbrmpa_aus_benth_2021
var gbrmpa_aus_benth_2021 = {
  source_id: 153,
  data_id_code: 'gbrmpa_aus_benth_2021',
  dataset_year: 2018,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.gbrmpa_aus_benth_2021,
  band_layer_name: [''],
  in_class_field_name: ['Value', 'Value', 'Value', 'Value'],
  in_class_value: [11, 12, 13, 15],
  pixel_value: [126, 122, 122, 122],
  efg_names: ['Subtidal sand beds', 'Photic coral reefs', 'Photic coral reefs', 'Photic coral reefs'],
  efg_codes: ['M1.7', 'M1.3', 'M1.3', 'M1.3']
};

//gea_congo_lcov_2026
var gea_congo_lcov_2026 = {
  source_id: 501,
  data_id_code: 'gea_congo_lcov_2026',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.gea_congo_lcov_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 17, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [1, 46, 46, 48, 49, 169, 0, 0, 2, 3, 3, 70, 70, 23, 23, 72, 50],
  efg_names: ['Tropical/Subtropical lowland rainforests', 'Annual croplands', 'Annual croplands', 'Plantations', 'Urban and industrial ecosystems', 'Intertidal forests and shrublands', 'No data', 'No data', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Permanent marshes', 'Derived semi-natural pastures and old fields'],
  efg_codes: ['T1.1', 'T7.1', 'T7.1', 'T7.3', 'T7.4', 'MFT1.2', '0', '0', 'T1.2', 'T1.3', 'T1.3', 'TF1.1', 'TF1.1', 'T4.2', 'T4.2', 'TF1.3', 'T7.5']
};

//gea_maldives_eco_2026
var gea_maldives_eco_2026 = {
  source_id: 567,
  data_id_code: 'gea_maldives_eco_2026',
  dataset_year: 2025,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.gea_maldives_eco_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [0, 157, 159, 163, 166, 169, 255, 46, 48, 49, 72],
  pixel_value: [0, 157, 159, 163, 166, 169, 0, 46, 48, 49, 72],
  efg_names: ['No data', 'Rocky shorelines', 'Sandy shorelines', 'Coastal shrublands and grasslands', 'Artificial shorelines', 'Intertidal forests and shrublands', 'No data', 'Annual croplands', 'Plantations', 'Urban and industrial ecosystems', 'Permanent marshes'],
  efg_codes: ['0', 'MT1.1', 'MT1.3', 'MT2.1', 'MT3.1', 'MFT1.2', '0', 'T7.1', 'T7.3', 'T7.4', 'TF1.3']
};

//gfw_global_plant_2024
var gfw_global_plant_2024 = {
  source_id: 171,
  data_id_code: 'gfw_global_plant_2024',
  dataset_year: null,
  vector_raster: null,
  ee_asset_id: repository.data_catalogue.gfw_global_plant_2024,
  band_layer_name: [''],
  in_class_field_name: ['simpleType', 'simpleType'],
  in_class_value: ['Planted forest', 'Tree crops'],
  pixel_value: [255, 48],
  efg_names: ['Not referable', 'Plantations'],
  efg_codes: ['NOTREF', 'T7.3']
};

//gfw_stham_soy_2022
var gfw_stham_soy_2022 = {
  source_id: 172,
  data_id_code: 'gfw_stham_soy_2022',
  dataset_year: 2022,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.gfw_stham_soy_2022,
  band_layer_name: [''],
  in_class_field_name: ['raster code'],
  in_class_value: [1],
  pixel_value: [46],
  efg_names: ['Annual croplands'],
  efg_codes: ['T7.1']
};

//glims_global_glacier_2013
var glims_global_glacier_2013 = {
  source_id: 15,
  data_id_code: 'glims_global_glacier_2013',
  dataset_year: null,
  vector_raster: null,
  ee_asset_id: repository.data_catalogue.glims_global_glacier_2013,
  band_layer_name: [''],
  in_class_field_name: ['line_type', 'line_type', 'line_type', 'line_type', 'line_type', 'line_type'],
  in_class_value: ['basin_bound', 'debris_cov', 'glac_bound', 'intrnl_rock', 'pro_lake', 'supra_lake'],
  pixel_value: [255, 255, 38, 39, 255, 255],
  efg_names: ['Not referable', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Not referable'],
  efg_codes: ['NOTREF', 'NOTREF', 'T6.1', 'T6.2', 'NOTREF', 'NOTREF']
};

//gmw_global_mangrove_2022
var gmw_global_mangrove_2022 = {
  source_id: 11,
  data_id_code: 'gmw_global_mangrove_2022',
  dataset_year: 2020,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.gmw_global_mangrove_2022,
  band_layer_name: [''],
  in_class_field_name: ['PXLVAL'],
  in_class_value: [1],
  pixel_value: [169],
  efg_names: ['Intertidal forests and shrublands'],
  efg_codes: ['MFT1.2']
};

//gmw_global_mangrove_2024
var gmw_global_mangrove_2024 = {
  source_id: 512,
  data_id_code: 'gmw_global_mangrove_2024',
  dataset_year: 2020,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.gmw_global_mangrove_2024,
  band_layer_name: [''],
  in_class_field_name: ['ClassID'],
  in_class_value: [1],
  pixel_value: [169],
  efg_names: ['Intertidal forests and shrublands'],
  efg_codes: ['MFT1.2']
};

//goog_global_forest_2026
var goog_global_forest_2026 = {
  source_id: 433,
  data_id_code: 'goog_global_forest_2026',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.goog_global_forest_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 2, 3, 4, 5, 6],
  pixel_value: [0, 0, 48, 48, 48, 0],
  efg_names: ['No data', 'No data', 'Plantations', 'Plantations', 'Plantations', 'No data'],
  efg_codes: ['0', '0', 'T7.3', 'T7.3', 'T7.3', '0']
};

//grsdc_global_owt_2022
var grsdc_global_owt_2022 = {
  source_id: 398,
  data_id_code: 'grsdc_global_owt_2022',
  dataset_year: 2021,
  vector_raster: 'Point',
  ee_asset_id: repository.data_catalogue.grsdc_global_owt_2022,
  band_layer_name: [''],
  in_class_field_name: ['Y2025Q1', 'Y2025Q1', 'Y2025Q1'],
  in_class_value: ['offshore wind farm substation', 'offshore wind turbine', 'under construction'],
  pixel_value: [154, 154, 154],
  efg_names: ['Submerged artificial structures', 'Submerged artificial structures', 'Submerged artificial structures'],
  efg_codes: ['M4.1', 'M4.1', 'M4.1']
};

//gww_global_wetland_2026
var gww_global_wetland_2026 = {
  source_id: 532,
  data_id_code: 'gww_global_wetland_2026',
  dataset_year: 2025,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.gww_global_wetland_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 2, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 30, 31, 4, 5],
  pixel_value: [159, 255, 255, 255, 110, 75, 255, 109, 158, 255, 255, 97, 255, 255, 116, 255, 255, 255, 157, 117, 255, 255, 169],
  efg_names: ['Sandy shorelines', 'Not referable', 'Not referable', 'Not referable', 'Freshwater aquafarms', 'Boreal, temperate and montane peat bogs', 'Not referable', 'Rice paddies', 'Muddy shorelines', 'Not referable', 'Not referable', 'Permanent salt and soda lakes', 'Not referable', 'Not referable', 'Permanently open riverine estuaries and bays', 'Not referable', 'Not referable', 'Not referable', 'Rocky shorelines', 'Intermittently closed and open lakes and lagoons', 'Not referable', 'Not referable', 'Intertidal forests and shrublands'],
  efg_codes: ['MT1.3', 'NOTREF', 'NOTREF', 'NOTREF', 'F3.4', 'TF1.6', 'NOTREF', 'F3.3', 'MT1.2', 'NOTREF', 'NOTREF', 'F2.6', 'NOTREF', 'NOTREF', 'FM1.2', 'NOTREF', 'NOTREF', 'NOTREF', 'MT1.1', 'FM1.3', 'NOTREF', 'NOTREF', 'MFT1.2']
};

//ibge_brazil_veg_2021
var ibge_brazil_veg_2021 = {
  source_id: 138,
  data_id_code: 'ibge_brazil_veg_2021',
  dataset_year: 2017,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.ibge_brazil_veg_2021,
  band_layer_name: [''],
  in_class_field_name: ['clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi', 'clas_domi'],
  in_class_value: ['Aa', 'Aab', 'Aac', 'Aap', 'Ab', 'Abb', 'Abc', 'Abp', 'Ac', 'Acc', 'Acp', 'Ag', 'Ai', 'Ap', 'Ar', 'As', 'Asb', 'Asc', 'Asp', 'Ass', 'Ca', 'Cb', 'Cbe', 'Cm', 'Cmu', 'Cs', 'Cse', 'Csu', 'Da', 'Dae', 'Dau', 'Db', 'Dbe', 'Dbu', 'Dl', 'Dm', 'Dme', 'Dmu', 'Dn', 'Ds', 'Dse', 'Dsu', 'Eaf', 'Eg', 'Egf', 'Egs', 'Epf', 'Fa', 'Fae', 'Fau', 'Fb', 'Fbe', 'Fm', 'Fme', 'Fs', 'Fse', 'Fsu', 'Ha', 'Hae', 'Hb', 'Hbe', 'Hbu', 'Hs', 'Hse', 'Hsu', 'Iu', 'LOt', 'La', 'Lap', 'Las', 'Lb', 'Lbp', 'Lbs', 'Ldp', 'Lds', 'Lg', 'Lgs', 'Magua', 'Ml', 'Mm', 'ONt', 'Pa', 'Paa', 'Paap', 'Paas', 'Pah', 'Pahp', 'Pahs', 'Pap', 'Pf', 'Pfh', 'Pfm', 'Pm', 'Pma', 'Pmb', 'Pmh', 'R', 'Ra', 'Re', 'Rp', 'Rs', 'SNt', 'SOt', 'SPt', 'STNt', 'STt', 'Sa', 'Saf', 'Sas', 'Sd', 'Sg', 'Sgf', 'Sgs', 'Sp', 'Spf', 'Sps', 'TNt', 'TPt', 'Ta', 'Taf', 'Tap', 'Tas', 'Tb', 'Tbs', 'Td', 'Tdp', 'Tds', 'Tgf', 'Tgp', 'Tgs', 'Tp', 'Tpf', 'Tpp', 'Tps', 'Vs', 'Vsp', 'Vss', 'rl', 'rlh', 'rm', 'rmb', 'rmh', 'rsb', 'rsh'],
  pixel_value: [70, 70, 70, 70, 1, 1, 1, 1, 46, 46, 48, 255, 255, 47, 255, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 70, 70, 70, 1, 1, 1, 3, 3, 3, 3, 255, 1, 1, 1, 25, 26, 26, 26, 25, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 49, 255, 4, 4, 4, 4, 4, 4, 255, 255, 73, 73, 255, 10, 10, 255, 255, 70, 70, 70, 72, 73, 72, 70, 255, 170, 169, 163, 163, 163, 163, 48, 48, 48, 48, 48, 255, 255, 255, 255, 255, 23, 23, 23, 2, 23, 23, 23, 23, 23, 23, 255, 255, 2, 2, 2, 2, 255, 255, 2, 2, 2, 23, 23, 23, 23, 23, 23, 23, 255, 255, 255, 16, 16, 16, 16, 16, 16, 16],
  efg_names: ['Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Annual croplands', 'Annual croplands', 'Plantations', 'Not referable', 'Not referable', 'Sown pastures and fields', 'Not referable', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Not referable', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate woodlands', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Urban and industrial ecosystems', 'Not referable', 'Tropical heath forests', 'Tropical heath forests', 'Tropical heath forests', 'Tropical heath forests', 'Tropical heath forests', 'Tropical heath forests', 'Not referable', 'Not referable', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Not referable', 'Warm temperate laurophyll forests', 'Warm temperate laurophyll forests', 'Not referable', 'Not referable', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Permanent marshes', 'Seasonal floodplain marshes', 'Permanent marshes', 'Tropical flooded forests and peat forests', 'Not referable', 'Coastal saltmarshes and reedbeds', 'Intertidal forests and shrublands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Not referable', 'Not referable', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Not referable', 'Not referable', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Not referable', 'Not referable', 'Not referable', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands'],
  efg_codes: ['TF1.1', 'TF1.1', 'TF1.1', 'TF1.1', 'T1.1', 'T1.1', 'T1.1', 'T1.1', 'T7.1', 'T7.1', 'T7.3', 'NOTREF', 'NOTREF', 'T7.2', 'NOTREF', 'T1.1', 'T1.1', 'T1.1', 'T1.1', 'T1.1', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'TF1.1', 'TF1.1', 'TF1.1', 'T1.1', 'T1.1', 'T1.1', 'T1.3', 'T1.3', 'T1.3', 'T1.3', 'NOTREF', 'T1.1', 'T1.1', 'T1.1', 'T4.4', 'T4.5', 'T4.5', 'T4.5', 'T4.4', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T7.4', 'NOTREF', 'T1.4', 'T1.4', 'T1.4', 'T1.4', 'T1.4', 'T1.4', 'NOTREF', 'NOTREF', 'TF1.4', 'TF1.4', 'NOTREF', 'T2.4', 'T2.4', 'NOTREF', 'NOTREF', 'TF1.1', 'TF1.1', 'TF1.1', 'TF1.3', 'TF1.4', 'TF1.3', 'TF1.1', 'NOTREF', 'MFT1.3', 'MFT1.2', 'MT2.1', 'MT2.1', 'MT2.1', 'MT2.1', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'T4.2', 'T4.2', 'T4.2', 'T1.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'NOTREF', 'NOTREF', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'NOTREF', 'NOTREF', 'T1.2', 'T1.2', 'T1.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'NOTREF', 'NOTREF', 'NOTREF', 'T3.1', 'T3.1', 'T3.1', 'T3.1', 'T3.1', 'T3.1', 'T3.1']
};

//iinh_iceland_eco_2024
var iinh_iceland_eco_2024 = {
  source_id: 245,
  data_id_code: 'iinh_iceland_eco_2024',
  dataset_year: 2023,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iinh_iceland_eco_2024,
  band_layer_name: [''],
  in_class_field_name: ['Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value'],
  in_class_value: [1, 10, 108, 11, 12, 122, 13, 130, 14, 15, 150, 152, 153, 16, 160, 161, 162, 17, 175, 176, 18, 19, 2, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 6, 61, 62, 63, 64, 7, 8, 9, 95, 98, 99],
  pixel_value: [40, 255, 38, 40, 40, 40, 40, 76, 19, 19, 49, 18, 48, 40, 40, 255, 255, 19, 255, 117, 40, 163, 40, 163, 170, 163, 170, 163, 255, 76, 76, 76, 75, 40, 76, 76, 76, 75, 76, 76, 75, 75, 76, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 19, 40, 40, 40, 40, 40, 40, 19, 100, 255, 100, 100, 19, 19, 255, 255, 255, 83],
  efg_names: ['Polar tundra and deserts', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Boreal and temperate fens', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Urban and industrial ecosystems', 'Cool temperate heathlands', 'Plantations', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Intermittently closed and open lakes and lagoons', 'Polar tundra and deserts', 'Coastal shrublands and grasslands', 'Polar tundra and deserts', 'Coastal shrublands and grasslands', 'Coastal saltmarshes and reedbeds', 'Coastal shrublands and grasslands', 'Coastal saltmarshes and reedbeds', 'Coastal shrublands and grasslands', 'Not referable', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal, temperate and montane peat bogs', 'Polar tundra and deserts', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Young rocky pavements, lava flows and screes', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Young rocky pavements, lava flows and screes', 'Geothermal pools and wetlands', 'Not referable', 'Geothermal pools and wetlands', 'Geothermal pools and wetlands', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Not referable', 'Not referable', 'Freeze-thaw rivers and streams'],
  efg_codes: ['T6.3', 'NOTREF', 'T6.1', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'TF1.7', 'T3.4', 'T3.4', 'T7.4', 'T3.3', 'T7.3', 'T6.3', 'T6.3', 'NOTREF', 'NOTREF', 'T3.4', 'NOTREF', 'FM1.3', 'T6.3', 'MT2.1', 'T6.3', 'MT2.1', 'MFT1.3', 'MT2.1', 'MFT1.3', 'MT2.1', 'NOTREF', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.6', 'T6.3', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.6', 'TF1.7', 'TF1.7', 'TF1.6', 'TF1.6', 'TF1.7', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T3.4', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T3.4', 'F2.9', 'NOTREF', 'F2.9', 'F2.9', 'T3.4', 'T3.4', 'NOTREF', 'NOTREF', 'NOTREF', 'F1.3']
};

//iirs_india_vegetation_2015
var iirs_india_vegetation_2015 = {
  source_id: 277,
  data_id_code: 'iirs_india_vegetation_2015',
  dataset_year: 2013,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iirs_india_vegetation_2015,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [0, 101, 102, 103, 106, 107, 108, 109, 11, 115, 116, 117, 12, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 131, 132, 133, 134, 135, 136, 137, 138, 139, 14, 141, 143, 144, 145, 147, 148, 15, 150, 151, 153, 154, 157, 158, 16, 160, 163, 17, 170, 171, 172, 173, 18, 180, 181, 185, 188, 19, 190, 191, 200, 21, 211, 22, 23, 24, 25, 255, 26, 27, 28, 29, 30, 31, 32, 36, 37, 38, 40, 41, 42, 44, 45, 46, 47, 48, 49, 53, 54, 55, 56, 58, 63, 66, 67, 71, 72, 73, 74, 75, 76, 77, 78, 80, 81, 82, 84, 85, 86, 87, 90, 94, 95, 96],
  pixel_value: [0, 48, 48, 48, 255, 46, 255, 255, 1, 255, 23, 23, 1, 255, 255, 2, 2, 23, 31, 41, 41, 22, 22, 30, 23, 255, 31, 255, 41, 255, 41, 41, 1, 22, 73, 22, 30, 23, 22, 1, 48, 48, 48, 48, 48, 46, 10, 48, 48, 2, 46, 33, 0, 255, 10, 255, 255, 74, 0, 7, 255, 255, 49, 7, 38, 2, 2, 2, 2, 0, 2, 2, 2, 22, 2, 7, 2, 2, 2, 1, 2, 7, 7, 10, 7, 2, 2, 2, 2, 22, 2, 22, 7, 10, 7, 169, 169, 169, 169, 169, 169, 169, 1, 70, 70, 70, 3, 255, 22, 1, 70, 1, 48, 48, 7, 48],
  efg_names: ['No data', 'Plantations', 'Plantations', 'Plantations', 'Not referable', 'Annual croplands', 'Not referable', 'Not referable', 'Tropical/Subtropical lowland rainforests', 'Not referable', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical lowland rainforests', 'Not referable', 'Not referable', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Succulent or Thorny deserts and semi-deserts', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Trophic savannas', 'Trophic savannas', 'Semi-desert steppe', 'Pyric tussock savannas', 'Not referable', 'Succulent or Thorny deserts and semi-deserts', 'Not referable', 'Temperate alpine grasslands and shrublands', 'Not referable', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Tropical/Subtropical lowland rainforests', 'Trophic savannas', 'Seasonal floodplain marshes', 'Trophic savannas', 'Semi-desert steppe', 'Pyric tussock savannas', 'Trophic savannas', 'Tropical/Subtropical lowland rainforests', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Annual croplands', 'Warm temperate laurophyll forests', 'Plantations', 'Plantations', 'Tropical/Subtropical dry forests and thickets', 'Annual croplands', 'Cool deserts and semi-deserts', 'No data', 'Not referable', 'Warm temperate laurophyll forests', 'Not referable', 'Not referable', 'Episodic arid floodplains', 'No data', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Boreal and temperate high montane forests and woodlands', 'Ice sheets, glaciers and perennial snowfields', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'No data', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Boreal and temperate high montane forests and woodlands', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Warm temperate laurophyll forests', 'Boreal and temperate high montane forests and woodlands', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Boreal and temperate high montane forests and woodlands', 'Warm temperate laurophyll forests', 'Boreal and temperate high montane forests and woodlands', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'Tropical/Subtropical lowland rainforests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical/Subtropical montane rainforests', 'Not referable', 'Trophic savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical flooded forests and peat forests', 'Tropical/Subtropical lowland rainforests', 'Plantations', 'Plantations', 'Boreal and temperate high montane forests and woodlands', 'Plantations'],
  efg_codes: ['0', 'T7.3', 'T7.3', 'T7.3', 'NOTREF', 'T7.1', 'NOTREF', 'NOTREF', 'T1.1', 'NOTREF', 'T4.2', 'T4.2', 'T1.1', 'NOTREF', 'NOTREF', 'T1.2', 'T1.2', 'T4.2', 'T5.2', 'T6.4', 'T6.4', 'T4.1', 'T4.1', 'T5.1', 'T4.2', 'NOTREF', 'T5.2', 'NOTREF', 'T6.4', 'NOTREF', 'T6.4', 'T6.4', 'T1.1', 'T4.1', 'TF1.4', 'T4.1', 'T5.1', 'T4.2', 'T4.1', 'T1.1', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T7.1', 'T2.4', 'T7.3', 'T7.3', 'T1.2', 'T7.1', 'T5.4', '0', 'NOTREF', 'T2.4', 'NOTREF', 'NOTREF', 'TF1.5', '0', 'T2.1', 'NOTREF', 'NOTREF', 'T7.4', 'T2.1', 'T6.1', 'T1.2', 'T1.2', 'T1.2', 'T1.2', '0', 'T1.2', 'T1.2', 'T1.2', 'T4.1', 'T1.2', 'T2.1', 'T1.2', 'T1.2', 'T1.2', 'T1.1', 'T1.2', 'T2.1', 'T2.1', 'T2.4', 'T2.1', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T4.1', 'T1.2', 'T4.1', 'T2.1', 'T2.4', 'T2.1', 'MFT1.2', 'MFT1.2', 'MFT1.2', 'MFT1.2', 'MFT1.2', 'MFT1.2', 'MFT1.2', 'T1.1', 'TF1.1', 'TF1.1', 'TF1.1', 'T1.3', 'NOTREF', 'T4.1', 'T1.1', 'TF1.1', 'T1.1', 'T7.3', 'T7.3', 'T2.1', 'T7.3']
};

//inegi_mex_lcov_2021
var inegi_mex_lcov_2021 = {
  source_id: 122,
  data_id_code: 'inegi_mex_lcov_2021',
  dataset_year: 2018,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.inegi_mex_lcov_2021,
  band_layer_name: [''],
  in_class_field_name: ['DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO', 'DESCRIPCIO'],
  in_class_value: ['ACUÍCOLA', 'AGRICULTURA DE HUMEDAD ANUAL', 'AGRICULTURA DE HUMEDAD ANUAL Y PERMANENTE', 'AGRICULTURA DE HUMEDAD ANUAL Y SEMIPERMANENTE', 'AGRICULTURA DE HUMEDAD PERMANENTE', 'AGRICULTURA DE HUMEDAD SEMIPERMANENTE', 'AGRICULTURA DE HUMEDAD SEMIPERMANENTE Y PERMANENTE', 'AGRICULTURA DE RIEGO ANUAL', 'AGRICULTURA DE RIEGO ANUAL Y PERMANENTE', 'AGRICULTURA DE RIEGO ANUAL Y SEMIPERMANENTE', 'AGRICULTURA DE RIEGO PERMANENTE', 'AGRICULTURA DE RIEGO SEMIPERMANENTE', 'AGRICULTURA DE RIEGO SEMIPERMANENTE Y PERMANENTE', 'AGRICULTURA DE TEMPORAL ANUAL', 'AGRICULTURA DE TEMPORAL ANUAL Y PERMANENTE', 'AGRICULTURA DE TEMPORAL ANUAL Y SEMIPERMANENTE', 'AGRICULTURA DE TEMPORAL PERMANENTE', 'AGRICULTURA DE TEMPORAL SEMIPERMANENTE', 'AGRICULTURA DE TEMPORAL SEMIPERMANENTE Y PERMANENTE', 'ASENTAMIENTOS HUMANOS', 'BOSQUE CULTIVADO', 'BOSQUE DE AYARÍN', 'BOSQUE DE CEDRO', 'BOSQUE DE ENCINO', 'BOSQUE DE ENCINO-PINO', 'BOSQUE DE GALERÍA', 'BOSQUE DE MEZQUITE', 'BOSQUE DE OYAMEL', 'BOSQUE DE PINO', 'BOSQUE DE PINO-ENCINO', 'BOSQUE DE TÁSCATE', 'BOSQUE INDUCIDO', 'BOSQUE MESÓFILO DE MONTAÑA', 'CHAPARRAL', 'CUERPO DE AGUA', 'DESPROVISTO DE VEGETACIÓN', 'MANGLAR', 'MATORRAL CRASICAULE', 'MATORRAL DESÉRTICO MICRÓFILO', 'MATORRAL DESÉRTICO ROSETÓFILO', 'MATORRAL ESPINOSO TAMAULIPECO', 'MATORRAL ROSETÓFILO COSTERO', 'MATORRAL SARCO-CRASICAULE', 'MATORRAL SARCO-CRASICAULE DE NEBLINA', 'MATORRAL SARCOCAULE', 'MATORRAL SUBMONTANO', 'MATORRAL SUBTROPICAL', 'MEZQUITAL TROPICAL', 'MEZQUITAL XERÓFILO', 'PALMAR INDUCIDO', 'PALMAR NATURAL', 'PASTIZAL CULTIVADO', 'PASTIZAL GIPSÓFILO', 'PASTIZAL HALÓFILO', 'PASTIZAL INDUCIDO', 'PASTIZAL NATURAL', 'POPAL', 'PRADERA DE ALTA MONTAÑA', 'SABANA', 'SABANOIDE', 'SELVA ALTA PERENNIFOLIA', 'SELVA ALTA SUBPERENNIFOLIA', 'SELVA BAJA CADUCIFOLIA', 'SELVA BAJA ESPINOSA CADUCIFOLIA', 'SELVA BAJA ESPINOSA SUBPERENNIFOLIA', 'SELVA BAJA PERENNIFOLIA', 'SELVA BAJA SUBCADUCIFOLIA', 'SELVA BAJA SUBPERENNIFOLIA', 'SELVA DE GALERÍA', 'SELVA MEDIANA CADUCIFOLIA', 'SELVA MEDIANA SUBCADUCIFOLIA', 'SELVA MEDIANA SUBPERENNIFOLIA', 'SIN VEGETACIÓN APARENTE', 'TULAR', 'VEGETACION SECUNDARIA ARBUSTIVA DE BOSQUE DE OYAMEL', 'VEGETACIÓN DE DESIERTOS ARENOSOS', 'VEGETACIÓN DE DUNAS COSTERAS', 'VEGETACIÓN DE GALERÍA', 'VEGETACIÓN DE PETÉN', 'VEGETACIÓN GIPSÓFILA', 'VEGETACIÓN HALÓFILA HIDRÓFILA', 'VEGETACIÓN HALÓFILA XERÓFILA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE AYARÍN', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE CEDRO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE ENCINO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE ENCINO-PINO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE GALERÍA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE MEZQUITE', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE PINO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE PINO-ENCINO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE DE TÁSCATE', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE BOSQUE MESÓFILO DE MONTAÑA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE CHAPARRAL', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MANGLAR', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL CRASICAULE', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL DESÉRTICO MICRÓFILO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL DESÉRTICO ROSETÓFILO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL ESPINOSO TAMAULIPECO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL ROSETÓFILO COSTERO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL SARCO-CRASICAULE', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL SARCO-CRASICAULE DE NEBLI', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL SARCOCAULE', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL SUBMONTANO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MATORRAL SUBTROPICAL', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MEZQUITAL TROPICAL', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE MEZQUITAL XERÓFILO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE PALMAR NATURAL', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE PASTIZAL GIPSÓFILO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE PASTIZAL HALÓFILO', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE PASTIZAL NATURAL', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA ALTA PERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA ALTA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA BAJA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA BAJA ESPINOSA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA BAJA ESPINOSA SUBPERENNIFOLI', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA BAJA PERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA BAJA SUBCADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA BAJA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA DE GALERÍA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA MEDIANA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA MEDIANA PERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA MEDIANA SUBCADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE SELVA MEDIANA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE VEGETACIÓN DE DESIERTOS ARENOSOS', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE VEGETACIÓN DE DUNAS COSTERAS', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE VEGETACIÓN DE GALERÍA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE VEGETACIÓN HALÓFILA HIDRÓFILA', 'VEGETACIÓN SECUNDARIA ARBUSTIVA DE VEGETACIÓN HALÓFILA XERÓFILA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE AYARÍN', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE CEDRO', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE ENCINO', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE ENCINO-PINO', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE GALERÍA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE MEZQUITE', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE OYAMEL', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE PINO', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE PINO-ENCINO', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE DE TÁSCATE', 'VEGETACIÓN SECUNDARIA ARBÓREA DE BOSQUE MESÓFILO DE MONTAÑA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE MANGLAR', 'VEGETACIÓN SECUNDARIA ARBÓREA DE MEZQUITAL TROPICAL', 'VEGETACIÓN SECUNDARIA ARBÓREA DE PALMAR NATURAL', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA ALTA PERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA ALTA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA BAJA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA BAJA ESPINOSA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA BAJA ESPINOSA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA BAJA PERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA BAJA SUBCADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA BAJA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA DE GALERÍA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA MEDIANA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA MEDIANA SUBCADUCIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE SELVA MEDIANA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA ARBÓREA DE VEGETACIÓN DE PETÉN', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE BOSQUE DE ENCINO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE BOSQUE DE ENCINO-PINO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE BOSQUE DE OYAMEL', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE BOSQUE DE PINO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE BOSQUE DE PINO-ENCINO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE BOSQUE DE TÁSCATE', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE BOSQUE MESÓFILO DE MONTAÑA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MANGLAR', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL CRASICAULE', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL DE CONIFERAS', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL DESÉRTICO MICRÓFILO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL DESÉRTICO ROSETÓFILO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL ESPINOSO TAMAULIPECO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL ROSETÓFILO COSTERO', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL SARCO-CRASICAULE', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE MATORRAL SARCO-CRASICAULE DE NEBLI', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE PALMAR NATURAL', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE PASTIZAL NATURAL', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA ALTA PERENNIFOLIA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA ALTA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA BAJA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA BAJA ESPINOSA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA BAJA ESPINOSA SUBPERENNIFOLI', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA MEDIANA CADUCIFOLIA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA MEDIANA SUBCADUCIFOLIA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE SELVA MEDIANA SUBPERENNIFOLIA', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE VEGETACIÓN DE DUNAS COSTERAS', 'VEGETACIÓN SECUNDARIA HERBÁCEA DE VEGETACIÓN HALÓFILA XERÓFILA'],
  pixel_value: [110, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 49, 48, 7, 7, 8, 8, 71, 2, 7, 7, 7, 7, 255, 10, 16, 0, 255, 169, 16, 31, 31, 16, 16, 16, 16, 16, 16, 2, 2, 16, 2, 2, 46, 26, 26, 255, 26, 72, 42, 23, 23, 1, 1, 2, 2, 1, 1, 2, 1, 71, 2, 2, 1, 255, 72, 255, 33, 163, 71, 169, 255, 170, 255, 50, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 50, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255],
  efg_names: ['Freshwater aquafarms', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Urban and industrial ecosystems', 'Plantations', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Tropical/Subtropical dry forests and thickets', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Warm temperate laurophyll forests', 'Seasonally dry tropical shrublands', 'No data', 'Not referable', 'Intertidal forests and shrublands', 'Seasonally dry tropical shrublands', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Seasonally dry tropical shrublands', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Seasonally dry tropical shrublands', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Annual croplands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Not referable', 'Temperate subhumid grasslands', 'Permanent marshes', 'Tropical alpine grasslands and herbfields', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Subtropical/temperate forested wetlands', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Not referable', 'Permanent marshes', 'Not referable', 'Cool deserts and semi-deserts', 'Coastal shrublands and grasslands', 'Subtropical/temperate forested wetlands', 'Intertidal forests and shrublands', 'Not referable', 'Coastal saltmarshes and reedbeds', 'Not referable', 'Derived semi-natural pastures and old fields', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Derived semi-natural pastures and old fields', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable'],
  efg_codes: ['F3.4', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.4', 'T7.3', 'T2.1', 'T2.1', 'T2.2', 'T2.2', 'TF1.2', 'T1.2', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'NOTREF', 'T2.4', 'T3.1', '0', 'NOTREF', 'MFT1.2', 'T3.1', 'T5.2', 'T5.2', 'T3.1', 'T3.1', 'T3.1', 'T3.1', 'T3.1', 'T3.1', 'T1.2', 'T1.2', 'T3.1', 'T1.2', 'T1.2', 'T7.1', 'T4.5', 'T4.5', 'NOTREF', 'T4.5', 'TF1.3', 'T6.5', 'T4.2', 'T4.2', 'T1.1', 'T1.1', 'T1.2', 'T1.2', 'T1.1', 'T1.1', 'T1.2', 'T1.1', 'TF1.2', 'T1.2', 'T1.2', 'T1.1', 'NOTREF', 'TF1.3', 'NOTREF', 'T5.4', 'MT2.1', 'TF1.2', 'MFT1.2', 'NOTREF', 'MFT1.3', 'NOTREF', 'T7.5', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'T7.5', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF']
};

//iucn_get_m21_2021
var iucn_get_m21_2021 = {
  source_id: 198,
  data_id_code: 'iucn_get_m21_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m21_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [135],
  efg_names: ['Epipelagic ocean waters'],
  efg_codes: ['M2.1']
};

//iucn_get_m22_2021
var iucn_get_m22_2021 = {
  source_id: 199,
  data_id_code: 'iucn_get_m22_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m22_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [136],
  efg_names: ['Mesopelagic ocean water'],
  efg_codes: ['M2.2']
};

//iucn_get_m23_2021
var iucn_get_m23_2021 = {
  source_id: 200,
  data_id_code: 'iucn_get_m23_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m23_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [137],
  efg_names: ['Bathypelagic ocean waters'],
  efg_codes: ['M2.3']
};

//iucn_get_m24_2021
var iucn_get_m24_2021 = {
  source_id: 201,
  data_id_code: 'iucn_get_m24_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m24_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [138],
  efg_names: ['Abyssopelagic ocean waters'],
  efg_codes: ['M2.4']
};

//iucn_get_m31_2021
var iucn_get_m31_2021 = {
  source_id: 203,
  data_id_code: 'iucn_get_m31_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m31_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [143],
  efg_names: ['Continental and island slopes'],
  efg_codes: ['M3.1']
};

//iucn_get_m32_2021
var iucn_get_m32_2021 = {
  source_id: 204,
  data_id_code: 'iucn_get_m32_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m32_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [144],
  efg_names: ['Submarine canyons'],
  efg_codes: ['M3.2']
};

//iucn_get_m33_2021
var iucn_get_m33_2021 = {
  source_id: 205,
  data_id_code: 'iucn_get_m33_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m33_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [145],
  efg_names: ['Abyssal plains'],
  efg_codes: ['M3.3']
};

//iucn_get_m34_2021
var iucn_get_m34_2021 = {
  source_id: 206,
  data_id_code: 'iucn_get_m34_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m34_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [146],
  efg_names: ['Seamounts, ridges and plateaus'],
  efg_codes: ['M3.4']
};

//iucn_get_m35_2021
var iucn_get_m35_2021 = {
  source_id: 207,
  data_id_code: 'iucn_get_m35_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m35_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [2],
  pixel_value: [147],
  efg_names: ['Deepwater biogenic beds'],
  efg_codes: ['M3.5']
};

//iucn_get_m36_2021
var iucn_get_m36_2021 = {
  source_id: 208,
  data_id_code: 'iucn_get_m36_2021',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.iucn_get_m36_2021,
  band_layer_name: [''],
  in_class_field_name: ['occurrence'],
  in_class_value: [1],
  pixel_value: [148],
  efg_names: ['Hadal trenches and troughs'],
  efg_codes: ['M3.6']
};

//jaxa_asia_lc_2023
var jaxa_asia_lc_2023 = {
  source_id: 401,
  data_id_code: 'jaxa_asia_lc_2023',
  dataset_year: 2023,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.jaxa_asia_lc_2023,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [0, 255, 255, 48, 48, 255, 255, 49, 49, 46, 109, 109, 255, 255, 255],
  efg_names: ['No data', 'Not referable', 'Not referable', 'Plantations', 'Plantations', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Annual croplands', 'Rice paddies', 'Rice paddies', 'Not referable', 'Not referable', 'Not referable'],
  efg_codes: ['0', 'NOTREF', 'NOTREF', 'T7.3', 'T7.3', 'NOTREF', 'NOTREF', 'T7.4', 'T7.4', 'T7.1', 'F3.3', 'F3.3', 'NOTREF', 'NOTREF', 'NOTREF']
};

//jaxa_vietnam_lcov_2020
var jaxa_vietnam_lcov_2020 = {
  source_id: 302,
  data_id_code: 'jaxa_vietnam_lcov_2020',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.jaxa_vietnam_lcov_2020,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 11, 12, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [0, 48, 255, 110, 49, 109, 46, 255, 48, 255, 255, 255],
  efg_names: ['No data', 'Plantations', 'Not referable', 'Freshwater aquafarms', 'Urban and industrial ecosystems', 'Rice paddies', 'Annual croplands', 'Not referable', 'Plantations', 'Not referable', 'Not referable', 'Not referable'],
  efg_codes: ['0', 'T7.3', 'NOTREF', 'F3.4', 'T7.4', 'F3.3', 'T7.1', 'NOTREF', 'T7.3', 'NOTREF', 'NOTREF', 'NOTREF']
};

//jcu_aus_saltmarsh_2023
var jcu_aus_saltmarsh_2023 = {
  source_id: 10,
  data_id_code: 'jcu_aus_saltmarsh_2023',
  dataset_year: 2022,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.jcu_aus_saltmarsh_2023,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [0, 1, 0, 1],
  pixel_value: [0, 170, 0, 170],
  efg_names: ['No data', 'Coastal saltmarshes and reedbeds', 'No data', 'Coastal saltmarshes and reedbeds'],
  efg_codes: ['0', 'MFT1.3', '0', 'MFT1.3']
};

//lde_lesotho_eco_2025
var lde_lesotho_eco_2025 = {
  source_id: 300,
  data_id_code: 'lde_lesotho_eco_2025',
  dataset_year: null,
  vector_raster: null,
  ee_asset_id: repository.data_catalogue.lde_lesotho_eco_2025,
  band_layer_name: [''],
  in_class_field_name: ['NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA'],
  in_class_value: [0, 1, 2, 3, 4, 5, 6],
  pixel_value: [0, 49, 46, 26, 94, 107, 108],
  efg_names: ['No data', 'Urban and industrial ecosystems', 'Annual croplands', 'Temperate subhumid grasslands', 'Seasonal freshwater lakes', 'Large reservoirs', 'Constructed lacustrine wetlands'],
  efg_codes: ['0', 'T7.4', 'T7.1', 'T4.5', 'F2.3', 'F3.1', 'F3.2']
};

//leca_europe_eco_2025
var leca_europe_eco_2025 = {
  source_id: 312,
  data_id_code: 'leca_europe_eco_2025',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.leca_europe_eco_2025,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [0, 100, 1000, 1101, 1201, 1202, 1203, 1204, 1205, 1302, 1401, 1501, 1502, 1503, 200, 2100, 2101, 2102, 2103, 2104, 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113, 2114, 2115, 2116, 2117, 2119, 2200, 2201, 2202, 2300, 2301, 2302, 2303, 2304, 2305, 300, 400, 4000, 4101, 4102, 4201, 4202, 4204, 4205, 4401, 4402, 4403, 4404, 4405, 4501, 4502, 4503, 4504, 4600, 4601, 4602, 4603, 5000, 5101, 5102, 5103, 5104, 5105, 5106, 5107, 5108, 5109, 5110, 5111, 5112, 5113, 5114, 5115, 5116, 5117, 5119, 5120, 5122, 5123, 5125, 5126, 5127, 5128, 5201, 5202, 5203, 5204, 5301, 5302, 5303, 5304, 5305, 5306, 5307, 5400, 5401, 5402, 5403, 5404, 5405, 5500, 5501, 5502, 5503, 5504, 5505, 5506, 5507, 5601, 5602, 5603, 5605, 5703, 6000, 6101, 6200, 6201, 6202, 6203, 6204, 6205, 6206, 6301, 6302, 6303, 6304, 6305, 6306, 6307, 6308, 6401, 6402, 6501, 6502, 6503, 6504, 65535, 6601, 6602, 6603, 6604, 6605, 6606, 6607, 6701, 6702, 6703, 6704, 6705, 6706, 6801, 6802, 6901, 6902, 6903, 7000, 7101, 7102, 7103, 7104, 7105, 7106, 7107, 7108, 7109, 7110, 7111, 7112, 7113, 7114, 7115, 7116, 7117, 7201, 7202, 7203, 7204, 7207, 7209, 7210, 7300, 7301, 7302, 7303, 7304, 7305, 7306, 7307, 7308, 7309, 7310, 7312, 7313, 7315, 7316, 7319, 7320, 7321, 7401, 7403, 8000, 8102, 8201, 8202, 8203, 8204, 8205, 8206, 8207, 8208, 8209, 8302, 8303, 8304, 8305, 8306, 8307, 8308, 8310, 8311, 8312, 8313, 8314, 8400, 8500, 8502, 8505, 8601, 8602, 8700, 8701, 8702, 9000, 9100, 9101, 9102, 9103, 9104, 9105, 9201, 9202, 9301, 9303, 9304, 9504, 9601, 9603],
  pixel_value: [49, 0, 170, 170, 170, 170, 170, 170, 170, 170, 170, 170, 170, 170, 255, 255, 159, 159, 159, 159, 163, 163, 163, 18, 18, 163, 163, 163, 8, 8, 7, 163, 163, 163, 160, 160, 160, 157, 157, 157, 157, 157, 157, 255, 255, 255, 75, 75, 75, 76, 76, 76, 76, 76, 76, 76, 76, 72, 72, 72, 73, 73, 73, 73, 73, 255, 30, 19, 19, 26, 26, 26, 26, 26, 50, 50, 26, 30, 50, 26, 26, 41, 41, 41, 41, 26, 26, 26, 26, 26, 26, 50, 50, 50, 50, 26, 26, 41, 26, 50, 50, 26, 41, 40, 41, 41, 41, 41, 255, 255, 255, 8, 255, 73, 255, 255, 30, 30, 73, 73, 50, 255, 40, 41, 41, 41, 41, 41, 41, 41, 17, 17, 17, 17, 17, 17, 17, 255, 18, 18, 17, 17, 18, 18, 0, 17, 18, 18, 18, 30, 30, 30, 163, 17, 17, 17, 17, 19, 17, 17, 71, 71, 71, 255, 71, 8, 8, 71, 71, 71, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 48, 12, 10, 10, 12, 10, 48, 48, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 12, 9, 7, 7, 7, 7, 7, 48, 255, 255, 19, 49, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 38, 40, 40, 255, 19, 19, 255, 255, 255, 255, 46, 46, 46, 46, 109, 46, 48, 48, 47, 50, 47, 48, 48, 48],
  efg_names: ['Urban and industrial ecosystems', 'No data', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Not referable', 'Not referable', 'Sandy shorelines', 'Sandy shorelines', 'Sandy shorelines', 'Sandy shorelines', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Cool temperate heathlands', 'Cool temperate heathlands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Boreal and temperate high montane forests and woodlands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Boulder and cobble shores', 'Boulder and cobble shores', 'Boulder and cobble shores', 'Rocky shorelines', 'Rocky shorelines', 'Rocky shorelines', 'Rocky shorelines', 'Rocky shorelines', 'Rocky shorelines', 'Not referable', 'Not referable', 'Not referable', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Boreal and temperate fens', 'Permanent marshes', 'Permanent marshes', 'Permanent marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Not referable', 'Semi-desert steppe', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Temperate subhumid grasslands', 'Semi-desert steppe', 'Derived semi-natural pastures and old fields', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate alpine grasslands and shrublands', 'Temperate subhumid grasslands', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Temperate subhumid grasslands', 'Temperate alpine grasslands and shrublands', 'Polar tundra and deserts', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Not referable', 'Not referable', 'Not referable', 'Deciduous temperate forests', 'Not referable', 'Seasonal floodplain marshes', 'Not referable', 'Not referable', 'Semi-desert steppe', 'Semi-desert steppe', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Derived semi-natural pastures and old fields', 'Not referable', 'Polar tundra and deserts', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Not referable', 'Cool temperate heathlands', 'Cool temperate heathlands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Cool temperate heathlands', 'Cool temperate heathlands', 'No data', 'Seasonally dry temperate heath and shrublands', 'Cool temperate heathlands', 'Cool temperate heathlands', 'Cool temperate heathlands', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Coastal shrublands and grasslands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Young rocky pavements, lava flows and screes', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Not referable', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Plantations', 'Temperate pyric sclerophyll forests and woodlands', 'Warm temperate laurophyll forests', 'Warm temperate laurophyll forests', 'Temperate pyric sclerophyll forests and woodlands', 'Warm temperate laurophyll forests', 'Plantations', 'Plantations', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Oceanic cool temperate rainforests', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Plantations', 'Not referable', 'Not referable', 'Young rocky pavements, lava flows and screes', 'Urban and industrial ecosystems', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Ice sheets, glaciers and perennial snowfields', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Not referable', 'Young rocky pavements, lava flows and screes', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Rice paddies', 'Annual croplands', 'Plantations', 'Plantations', 'Sown pastures and fields', 'Derived semi-natural pastures and old fields', 'Sown pastures and fields', 'Plantations', 'Plantations', 'Plantations'],
  efg_codes: ['T7.4', '0', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'NOTREF', 'NOTREF', 'MT1.3', 'MT1.3', 'MT1.3', 'MT1.3', 'MT2.1', 'MT2.1', 'MT2.1', 'T3.3', 'T3.3', 'MT2.1', 'MT2.1', 'MT2.1', 'T2.2', 'T2.2', 'T2.1', 'MT2.1', 'MT2.1', 'MT2.1', 'MT1.4', 'MT1.4', 'MT1.4', 'MT1.1', 'MT1.1', 'MT1.1', 'MT1.1', 'MT1.1', 'MT1.1', 'NOTREF', 'NOTREF', 'NOTREF', 'TF1.6', 'TF1.6', 'TF1.6', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.7', 'TF1.3', 'TF1.3', 'TF1.3', 'TF1.4', 'TF1.4', 'TF1.4', 'TF1.4', 'TF1.4', 'NOTREF', 'T5.1', 'T3.4', 'T3.4', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T7.5', 'T7.5', 'T4.5', 'T5.1', 'T7.5', 'T4.5', 'T4.5', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T7.5', 'T7.5', 'T7.5', 'T7.5', 'T4.5', 'T4.5', 'T6.4', 'T4.5', 'T7.5', 'T7.5', 'T4.5', 'T6.4', 'T6.3', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'NOTREF', 'NOTREF', 'NOTREF', 'T2.2', 'NOTREF', 'TF1.4', 'NOTREF', 'NOTREF', 'T5.1', 'T5.1', 'TF1.4', 'TF1.4', 'T7.5', 'NOTREF', 'T6.3', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'NOTREF', 'T3.3', 'T3.3', 'T3.2', 'T3.2', 'T3.3', 'T3.3', '0', 'T3.2', 'T3.3', 'T3.3', 'T3.3', 'T5.1', 'T5.1', 'T5.1', 'MT2.1', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T3.4', 'T3.2', 'T3.2', 'TF1.2', 'TF1.2', 'TF1.2', 'NOTREF', 'TF1.2', 'T2.2', 'T2.2', 'TF1.2', 'TF1.2', 'TF1.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T7.3', 'T2.6', 'T2.4', 'T2.4', 'T2.6', 'T2.4', 'T7.3', 'T7.3', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.6', 'T2.3', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T7.3', 'NOTREF', 'NOTREF', 'T3.4', 'T7.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T3.4', 'T6.1', 'T6.3', 'T6.3', 'NOTREF', 'T3.4', 'T3.4', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'F3.3', 'T7.1', 'T7.3', 'T7.3', 'T7.2', 'T7.5', 'T7.2', 'T7.3', 'T7.3', 'T7.3']
};

//mapb_argen_lcov_2026
var mapb_argen_lcov_2026 = {
  source_id: 488,
  data_id_code: 'mapb_argen_lcov_2026',
  dataset_year: 2024,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.mapb_argen_lcov_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [11, 12, 15, 19, 21, 24, 25, 27, 3, 33, 34, 36, 4, 6, 63, 66, 73, 77, 9],
  pixel_value: [73, 26, 47, 46, 255, 49, 255, 0, 255, 255, 38, 48, 255, 71, 255, 255, 75, 255, 48],
  efg_names: ['Seasonal floodplain marshes', 'Temperate subhumid grasslands', 'Sown pastures and fields', 'Annual croplands', 'Not referable', 'Urban and industrial ecosystems', 'Not referable', 'No data', 'Not referable', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Plantations', 'Not referable', 'Subtropical/temperate forested wetlands', 'Not referable', 'Not referable', 'Boreal, temperate and montane peat bogs', 'Not referable', 'Plantations'],
  efg_codes: ['TF1.4', 'T4.5', 'T7.2', 'T7.1', 'NOTREF', 'T7.4', 'NOTREF', '0', 'NOTREF', 'NOTREF', 'T6.1', 'T7.3', 'NOTREF', 'TF1.2', 'NOTREF', 'NOTREF', 'TF1.6', 'NOTREF', 'T7.3']
};

//mapb_boliv_lcov_2024
var mapb_boliv_lcov_2024 = {
  source_id: 482,
  data_id_code: 'mapb_boliv_lcov_2024',
  dataset_year: 2024,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.mapb_boliv_lcov_2024,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [11, 12, 13, 15, 21, 23, 24, 25, 29, 3, 30, 31, 33, 34, 39, 4, 6, 61, 66, 68, 72, 81, 82],
  pixel_value: [73, 23, 2, 47, 255, 255, 49, 255, 19, 255, 49, 110, 255, 38, 46, 23, 70, 98, 41, 41, 46, 41, 74],
  efg_names: ['Seasonal floodplain marshes', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Sown pastures and fields', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Not referable', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Urban and industrial ecosystems', 'Freshwater aquafarms', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Annual croplands', 'Pyric tussock savannas', 'Tropical flooded forests and peat forests', 'Ephemeral salt lakes', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Annual croplands', 'Temperate alpine grasslands and shrublands', 'Episodic arid floodplains'],
  efg_codes: ['TF1.4', 'T4.2', 'T1.2', 'T7.2', 'NOTREF', 'NOTREF', 'T7.4', 'NOTREF', 'T3.4', 'NOTREF', 'T7.4', 'F3.4', 'NOTREF', 'T6.1', 'T7.1', 'T4.2', 'TF1.1', 'F2.7', 'T6.4', 'T6.4', 'T7.1', 'T6.4', 'TF1.5']
};

//mapb_ecuad_lcov_2026
var mapb_ecuad_lcov_2026 = {
  source_id: 487,
  data_id_code: 'mapb_ecuad_lcov_2026',
  dataset_year: 2025,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.mapb_ecuad_lcov_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [11, 12, 13, 21, 23, 24, 25, 27, 29, 3, 30, 31, 33, 34, 4, 5, 6, 68, 74, 81, 82, 9],
  pixel_value: [73, 255, 255, 255, 255, 49, 255, 0, 19, 255, 49, 255, 255, 38, 255, 169, 70, 255, 48, 42, 75, 48],
  efg_names: ['Seasonal floodplain marshes', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Not referable', 'No data', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Urban and industrial ecosystems', 'Not referable', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Intertidal forests and shrublands', 'Tropical flooded forests and peat forests', 'Not referable', 'Plantations', 'Tropical alpine grasslands and herbfields', 'Boreal, temperate and montane peat bogs', 'Plantations'],
  efg_codes: ['TF1.4', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'T7.4', 'NOTREF', '0', 'T3.4', 'NOTREF', 'T7.4', 'NOTREF', 'NOTREF', 'T6.1', 'NOTREF', 'MFT1.2', 'TF1.1', 'NOTREF', 'T7.3', 'T6.5', 'TF1.6', 'T7.3']
};

//mapb_peru_lcov_2026
var mapb_peru_lcov_2026 = {
  source_id: 483,
  data_id_code: 'mapb_peru_lcov_2026',
  dataset_year: 2025,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.mapb_peru_lcov_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [12, 15, 21, 23, 24, 25, 27, 3, 30, 31, 33, 34, 35, 4, 40, 5, 51, 52, 6, 61, 66, 68, 70, 82, 9, 92],
  pixel_value: [255, 47, 255, 255, 49, 255, 0, 255, 49, 155, 255, 38, 48, 255, 109, 169, 73, 255, 70, 98, 255, 255, 255, 255, 48, 19],
  efg_names: ['Not referable', 'Sown pastures and fields', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Not referable', 'No data', 'Not referable', 'Urban and industrial ecosystems', 'Marine aquafarms', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Plantations', 'Not referable', 'Rice paddies', 'Intertidal forests and shrublands', 'Seasonal floodplain marshes', 'Not referable', 'Tropical flooded forests and peat forests', 'Ephemeral salt lakes', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Plantations', 'Young rocky pavements, lava flows and screes'],
  efg_codes: ['NOTREF', 'T7.2', 'NOTREF', 'NOTREF', 'T7.4', 'NOTREF', '0', 'NOTREF', 'T7.4', 'M4.2', 'NOTREF', 'T6.1', 'T7.3', 'NOTREF', 'F3.3', 'MFT1.2', 'TF1.4', 'NOTREF', 'TF1.1', 'F2.7', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'T7.3', 'T3.4']
};

//mapb_uruguay_lcov_2026
var mapb_uruguay_lcov_2026 = {
  source_id: 486,
  data_id_code: 'mapb_uruguay_lcov_2026',
  dataset_year: 2024,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.mapb_uruguay_lcov_2026,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [11, 12, 15, 18, 22, 3, 33, 79, 80, 83],
  pixel_value: [255, 50, 47, 46, 0, 25, 0, 48, 48, 48],
  efg_names: ['Not referable', 'Derived semi-natural pastures and old fields', 'Sown pastures and fields', 'Annual croplands', 'No data', 'Temperate woodlands', 'No data', 'Plantations', 'Plantations', 'Plantations'],
  efg_codes: ['NOTREF', 'T7.5', 'T7.2', 'T7.1', '0', 'T4.4', '0', 'T7.3', 'T7.3', 'T7.3']
};

//mapb_venez_lcov_2025
var mapb_venez_lcov_2025 = {
  source_id: 485,
  data_id_code: 'mapb_venez_lcov_2025',
  dataset_year: 2024,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.mapb_venez_lcov_2025,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [11, 12, 13, 15, 18, 21, 23, 24, 25, 29, 3, 30, 31, 32, 33, 34, 4, 5, 50, 6, 66, 68, 81, 82, 9],
  pixel_value: [73, 23, 255, 47, 255, 255, 255, 49, 49, 19, 255, 49, 255, 255, 255, 38, 23, 169, 255, 70, 255, 255, 42, 75, 48],
  efg_names: ['Seasonal floodplain marshes', 'Pyric tussock savannas', 'Not referable', 'Sown pastures and fields', 'Not referable', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Urban and industrial ecosystems', 'Not referable', 'Not referable', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Pyric tussock savannas', 'Intertidal forests and shrublands', 'Not referable', 'Tropical flooded forests and peat forests', 'Not referable', 'Not referable', 'Tropical alpine grasslands and herbfields', 'Boreal, temperate and montane peat bogs', 'Plantations'],
  efg_codes: ['TF1.4', 'T4.2', 'NOTREF', 'T7.2', 'NOTREF', 'NOTREF', 'NOTREF', 'T7.4', 'T7.4', 'T3.4', 'NOTREF', 'T7.4', 'NOTREF', 'NOTREF', 'NOTREF', 'T6.1', 'T4.2', 'MFT1.2', 'NOTREF', 'TF1.1', 'NOTREF', 'NOTREF', 'T6.5', 'TF1.6', 'T7.3']
};

//minam_peru_eco_2019
var minam_peru_eco_2019 = {
  source_id: 419,
  data_id_code: 'minam_peru_eco_2019',
  dataset_year: 2016,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.minam_peru_eco_2019,
  band_layer_name: [''],
  in_class_field_name: ['SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO', 'SIMBOLO'],
  in_class_value: ['Agri', 'B-aY', 'B-ai', 'B-bY', 'B-ca', 'B-cb', 'B-mY', 'B-tni', 'Bes-cm', 'Bes-in', 'Bes-ll', 'Besr', 'Bo', 'Br-a', 'Br-ma', 'Br-mvoc', 'Bs-cSD', 'BtP', 'Caa', 'Dc', 'Ene-Peren�', 'Hc', 'Jal', 'L', 'Lo', 'Ma', 'Mg', 'Min', 'Mx', 'Pa', 'Pac', 'Pf', 'Pha', 'Pjph', 'Pjps', 'Ppal', 'R', 'Shp', 'Urb', 'Var', 'Vsec', 'Zp-gla'],
  pixel_value: [46, 3, 70, 3, 1, 1, 3, 1, 2, 2, 2, 2, 75, 3, 3, 3, 1, 1, 255, 34, 2, 170, 42, 255, 31, 16, 169, 49, 31, 42, 1, 48, 72, 42, 42, 70, 255, 23, 49, 4, 50, 38],
  efg_names: ['Annual croplands', 'Tropical/Subtropical montane rainforests', 'Tropical flooded forests and peat forests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Boreal, temperate and montane peat bogs', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Not referable', 'Hyper-arid deserts', 'Tropical/Subtropical dry forests and thickets', 'Coastal saltmarshes and reedbeds', 'Tropical alpine grasslands and herbfields', 'Not referable', 'Succulent or Thorny deserts and semi-deserts', 'Seasonally dry tropical shrublands', 'Intertidal forests and shrublands', 'Urban and industrial ecosystems', 'Succulent or Thorny deserts and semi-deserts', 'Tropical alpine grasslands and herbfields', 'Tropical/Subtropical lowland rainforests', 'Plantations', 'Permanent marshes', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical flooded forests and peat forests', 'Not referable', 'Pyric tussock savannas', 'Urban and industrial ecosystems', 'Tropical heath forests', 'Derived semi-natural pastures and old fields', 'Ice sheets, glaciers and perennial snowfields'],
  efg_codes: ['T7.1', 'T1.3', 'TF1.1', 'T1.3', 'T1.1', 'T1.1', 'T1.3', 'T1.1', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'TF1.6', 'T1.3', 'T1.3', 'T1.3', 'T1.1', 'T1.1', 'NOTREF', 'T5.5', 'T1.2', 'MFT1.3', 'T6.5', 'NOTREF', 'T5.2', 'T3.1', 'MFT1.2', 'T7.4', 'T5.2', 'T6.5', 'T1.1', 'T7.3', 'TF1.3', 'T6.5', 'T6.5', 'TF1.1', 'NOTREF', 'T4.2', 'T7.4', 'T1.4', 'T7.5', 'T6.1']
};

//must_malawi_eco_2024
var must_malawi_eco_2024 = {
  source_id: 215,
  data_id_code: 'must_malawi_eco_2024',
  dataset_year: 2018,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.must_malawi_eco_2024,
  band_layer_name: [''],
  in_class_field_name: ['Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem', 'Ecosystem'],
  in_class_value: ['Afromontain rain forest with other forests and wetlands', 'Afromontane rain forest', 'Brachystegia-Juberrnadia woodlands', 'Bua Catchment Rivers', 'Bua and Dwanga Inshore Lake', 'Bua-Lusa Wetlands', 'Central Offshore Lake', 'Deciduous Forest and thicket', 'Drier miombo woodland', 'Dwangwa Catchment Rivers', 'Dwangwa Catchment Wetlands', 'Eastern Inlet Inshore Lake', 'Edaphic grassland on drainage', 'Edaphic wooded grassland', 'Elephant Marsh Wetlands', 'Karonga Lakeshore Rivers', 'Karonga Lakeshore Wetlands', 'Kasankha Bay Inshore Lake', 'Lake Chilwa', 'Lake Chilwa Catchment Rivers', 'Lake Chilwa Wetlands', 'Lake Chiuta Catchment Rivers', 'Lake Chiuta Wetlands', 'Lake Malombe', 'Lakeshore Zambezian woodlands', 'Linthipe Catchment Rivers', 'Linthipe Wetlands', 'Lower Shire Swamp', 'Majete Wetlands', 'Miombo woodland on hills and rocky outcrops', 'Montane Ericaceous belt', 'Mopane woodland and scrub woodland', 'Mosaic of montane grassland and afromontane forest', 'Mulanje Mountain Ericaceous belt', 'Mulanje Mountain Miombo woodlands', 'Ndindi Marsh Wetlands', 'Nkhatabay Lakeshore Catchment Rivers', 'Nkhatabay Lakeshore Wetlands', 'Nkhatabay and Central Inshore Lake', 'Nkhotakota Inshore Lake', 'Nkhotakota Lakeshore Catchment Rivers', 'Nkhotakota-Salima Lakeshore Wetlands', 'North Rukuru Catchment Rivers', 'North Rukuru Wetlands', 'North Zambezian undifferentiated woodland', 'Northern Inshore Lake', 'Northern Offshore Lake', 'Open Miombo hills', 'Ruo Catchment Rivers', 'Shire Catchment Rivers', 'Shoreline Sandy Areas', 'Songwe Catchment Rivers', 'Songwe Catchment Wetlands', 'South East Lakeshore Catchment Rivers', 'South East Lakeshore Wetlands', 'South Rukuru Catchment Rivers', 'South Rukuru Wetlands', 'South West Lakeshore Catchment Rivers', 'Southern Offshore Lake', 'Tall Miombo', 'Terminalia sericea woodland', 'Transition Woodland', 'Vwaza Marsh Wetlands', 'Wetter miombo woodland', 'Zambezian miombo', 'Zanzibar-Inhambane transitional lowland rain forest', 'Zanzibar-Inhambane transitional rain forest'],
  pixel_value: [3, 3, 23, 82, 92, 73, 92, 23, 23, 82, 72, 92, 23, 23, 72, 82, 73, 92, 93, 82, 72, 82, 73, 93, 23, 82, 73, 72, 73, 23, 16, 23, 3, 16, 23, 72, 82, 73, 92, 92, 82, 73, 82, 73, 23, 92, 92, 23, 82, 82, 73, 82, 72, 82, 72, 82, 73, 82, 92, 22, 23, 22, 72, 23, 23, 1, 3],
  efg_names: ['Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Pyric tussock savannas', 'Permanent lowland rivers', 'Large permanent freshwater lakes', 'Seasonal floodplain marshes', 'Large permanent freshwater lakes', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Permanent lowland rivers', 'Permanent marshes', 'Large permanent freshwater lakes', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Permanent marshes', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Large permanent freshwater lakes', 'Small permanent freshwater lakes', 'Permanent lowland rivers', 'Permanent marshes', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Small permanent freshwater lakes', 'Pyric tussock savannas', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Permanent marshes', 'Seasonal floodplain marshes', 'Pyric tussock savannas', 'Seasonally dry tropical shrublands', 'Pyric tussock savannas', 'Tropical/Subtropical montane rainforests', 'Seasonally dry tropical shrublands', 'Pyric tussock savannas', 'Permanent marshes', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Large permanent freshwater lakes', 'Large permanent freshwater lakes', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Pyric tussock savannas', 'Large permanent freshwater lakes', 'Large permanent freshwater lakes', 'Pyric tussock savannas', 'Permanent lowland rivers', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Permanent lowland rivers', 'Permanent marshes', 'Permanent lowland rivers', 'Permanent marshes', 'Permanent lowland rivers', 'Seasonal floodplain marshes', 'Permanent lowland rivers', 'Large permanent freshwater lakes', 'Trophic savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Permanent marshes', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical montane rainforests'],
  efg_codes: ['T1.3', 'T1.3', 'T4.2', 'F1.2', 'F2.1', 'TF1.4', 'F2.1', 'T4.2', 'T4.2', 'F1.2', 'TF1.3', 'F2.1', 'T4.2', 'T4.2', 'TF1.3', 'F1.2', 'TF1.4', 'F2.1', 'F2.2', 'F1.2', 'TF1.3', 'F1.2', 'TF1.4', 'F2.2', 'T4.2', 'F1.2', 'TF1.4', 'TF1.3', 'TF1.4', 'T4.2', 'T3.1', 'T4.2', 'T1.3', 'T3.1', 'T4.2', 'TF1.3', 'F1.2', 'TF1.4', 'F2.1', 'F2.1', 'F1.2', 'TF1.4', 'F1.2', 'TF1.4', 'T4.2', 'F2.1', 'F2.1', 'T4.2', 'F1.2', 'F1.2', 'TF1.4', 'F1.2', 'TF1.3', 'F1.2', 'TF1.3', 'F1.2', 'TF1.4', 'F1.2', 'F2.1', 'T4.1', 'T4.2', 'T4.1', 'TF1.3', 'T4.2', 'T4.2', 'T1.1', 'T1.3']
};

//mvot_uruguay_lcov_2024
var mvot_uruguay_lcov_2024 = {
  source_id: 409,
  data_id_code: 'mvot_uruguay_lcov_2024',
  dataset_year: 2022,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.mvot_uruguay_lcov_2024,
  band_layer_name: [''],
  in_class_field_name: ['SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE', 'SUBCLASE'],
  in_class_value: ['Arbusto', 'Area Impermeable', 'Area Impermeable Dispersa', 'Arena', 'Ba�ados/Humedales', 'Bosque Nativo', 'Bosque Nativo Disperso', 'Cantera, Arenera, Mina a Cielo Abierto', 'Cuerpo de Agua Artificial', 'Cuerpo de Agua Natural', 'Cultivo de Arroz', 'Cultivo de Ca�a de Azucar', 'Cultivo de invierno', 'Cultivo de invierno y verano (Doble Cultivo)', 'Cultivo de verano', 'Cultivos peque�os', 'Cultivos peque�os', 'Frutales', 'Monte de abrigo y sombra', 'Palmares', 'Pastizal', 'Pastizal Con Afloramiento Rocoso', 'Pastizal H�medo y/o Periodicamente Inundado', 'Pastizal de Uso Agr�cola', 'Pastizal de uso agr�cola', 'Pastizal y Palmares', 'Plantaci�n Forestal nueva o cosechada', 'Plantaci�n Forestal Eucaliptus', 'Plantaci�n Forestal Mixta o Desconocida', 'Plantaci�n Forestal Pino', 'Plantaci�n Forestal nueva o cosechada', 'Roca Consolidada', 'Suelo Desnudo', 'Suelo Desnudo de Uso Agr�cola'],
  pixel_value: [255, 49, 49, 255, 72, 25, 25, 49, 108, 255, 109, 46, 46, 46, 46, 46, 46, 48, 48, 23, 255, 19, 73, 46, 46, 23, 48, 48, 48, 48, 48, 19, 255, 46],
  efg_names: ['Not referable', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Not referable', 'Permanent marshes', 'Temperate woodlands', 'Temperate woodlands', 'Urban and industrial ecosystems', 'Constructed lacustrine wetlands', 'Not referable', 'Rice paddies', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands', 'Plantations', 'Plantations', 'Pyric tussock savannas', 'Not referable', 'Young rocky pavements, lava flows and screes', 'Seasonal floodplain marshes', 'Annual croplands', 'Annual croplands', 'Pyric tussock savannas', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Young rocky pavements, lava flows and screes', 'Not referable', 'Annual croplands'],
  efg_codes: ['NOTREF', 'T7.4', 'T7.4', 'NOTREF', 'TF1.3', 'T4.4', 'T4.4', 'T7.4', 'F3.2', 'NOTREF', 'F3.3', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.1', 'T7.3', 'T7.3', 'T4.2', 'NOTREF', 'T3.4', 'TF1.4', 'T7.1', 'T7.1', 'T4.2', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T3.4', 'NOTREF', 'T7.1']
};

//ncs_singapore_eco_2019
var ncs_singapore_eco_2019 = {
  source_id: 412,
  data_id_code: 'ncs_singapore_eco_2019',
  dataset_year: 2018,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.ncs_singapore_eco_2019,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [49, 169, 255, 255, 255, 49, 49, 1, 255, 49, 49, 255, 255],
  efg_names: ['Urban and industrial ecosystems', 'Intertidal forests and shrublands', 'Not referable', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Tropical/Subtropical lowland rainforests', 'Not referable', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Not referable', 'Not referable'],
  efg_codes: ['T7.4', 'MFT1.2', 'NOTREF', 'NOTREF', 'NOTREF', 'T7.4', 'T7.4', 'T1.1', 'NOTREF', 'T7.4', 'T7.4', 'NOTREF', 'NOTREF']
};

//nies_japan_lcov_2024
var nies_japan_lcov_2024 = {
  source_id: 271,
  data_id_code: 'nies_japan_lcov_2024',
  dataset_year: 2024,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.nies_japan_lcov_2024,
  band_layer_name: [''],
  in_class_field_name: ['EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID', 'EFG_ID'],
  in_class_value: ['F/M0.0', 'F1.1', 'F2.2', 'F3.3', 'FM1.3', 'M1.1', 'MFT1.2', 'MFT1.3', 'MT1.1', 'MT2.1', 'MT2.2', 'T1.1', 'T1.3', 'T2.1', 'T2.2', 'T2.4', 'T3.4', 'T6.1', 'T6.2', 'T6.4', 'T7.1', 'T7.2', 'T7.3', 'T7.4', 'T7.5', 'TF1.2', 'TF1.4', 'TF1.6', 'TF1.7'],
  pixel_value: [0, 81, 93, 109, 117, 120, 169, 170, 157, 163, 164, 1, 3, 7, 8, 10, 19, 38, 39, 41, 46, 47, 48, 49, 50, 71, 73, 75, 76],
  efg_names: ['No data', 'Permanent upland streams', 'Small permanent freshwater lakes', 'Rice paddies', 'Intermittently closed and open lakes and lagoons', 'Seagrass meadows', 'Intertidal forests and shrublands', 'Coastal saltmarshes and reedbeds', 'Rocky shorelines', 'Coastal shrublands and grasslands', 'Large seabird and pinniped colonies', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical montane rainforests', 'Boreal and temperate high montane forests and woodlands', 'Deciduous temperate forests', 'Warm temperate laurophyll forests', 'Young rocky pavements, lava flows and screes', 'Ice sheets, glaciers and perennial snowfields', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Temperate alpine grasslands and shrublands', 'Annual croplands', 'Sown pastures and fields', 'Plantations', 'Urban and industrial ecosystems', 'Derived semi-natural pastures and old fields', 'Subtropical/temperate forested wetlands', 'Seasonal floodplain marshes', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens'],
  efg_codes: ['0', 'F1.1', 'F2.2', 'F3.3', 'FM1.3', 'M1.1', 'MFT1.2', 'MFT1.3', 'MT1.1', 'MT2.1', 'MT2.2', 'T1.1', 'T1.3', 'T2.1', 'T2.2', 'T2.4', 'T3.4', 'T6.1', 'T6.2', 'T6.4', 'T7.1', 'T7.2', 'T7.3', 'T7.4', 'T7.5', 'TF1.2', 'TF1.4', 'TF1.6', 'TF1.7']
};

//nnsf_china_aqc_2020
var nnsf_china_aqc_2020 = {
  source_id: 275,
  data_id_code: 'nnsf_china_aqc_2020',
  dataset_year: 2019,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.nnsf_china_aqc_2020,
  band_layer_name: [''],
  in_class_field_name: ['Class', 'Class'],
  in_class_value: ['MAC', 'MPC'],
  pixel_value: [155, 155],
  efg_names: ['Marine aquafarms', 'Marine aquafarms'],
  efg_codes: ['M4.2', 'M4.2']
};

//noru_maldiv_seagrass_2024
var noru_maldiv_seagrass_2024 = {
  source_id: 110,
  data_id_code: 'noru_maldiv_seagrass_2024',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.noru_maldiv_seagrass_2024,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [0, 1, 0, 1],
  pixel_value: [0, 120, 0, 120],
  efg_names: ['No data', 'Seagrass meadows', 'No data', 'Seagrass meadows'],
  efg_codes: ['0', 'M1.1', '0', 'M1.1']
};

//nsidc_global_glacier_2023
var nsidc_global_glacier_2023 = {
  source_id: 429,
  data_id_code: 'nsidc_global_glacier_2023',
  dataset_year: 2000,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.nsidc_global_glacier_2023,
  band_layer_name: [''],
  in_class_field_name: ['primeclass', 'primeclass', 'primeclass', 'primeclass', 'primeclass', 'primeclass', 'primeclass', 'primeclass', 'primeclass'],
  in_class_value: [0, 1, 10, 2, 3, 4, 5, 6, 7],
  pixel_value: [38, 38, 38, 38, 38, 38, 38, 38, 38],
  efg_names: ['Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields'],
  efg_codes: ['T6.1', 'T6.1', 'T6.1', 'T6.1', 'T6.1', 'T6.1', 'T6.1', 'T6.1', 'T6.1']
};

//nsidc_nhemis_seaice_2024
var nsidc_nhemis_seaice_2024 = {
  source_id: 69,
  data_id_code: 'nsidc_nhemis_seaice_2024',
  dataset_year: 2024,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.nsidc_nhemis_seaice_2024,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [0, 1, 253, 254, 255],
  pixel_value: [0, 139, 0, 0, 0],
  efg_names: ['No data', 'Sea ice', 'No data', 'No data', 'No data'],
  efg_codes: ['0', 'M2.5', '0', '0', '0']
};

//nsidc_shemis_seaice_2023
var nsidc_shemis_seaice_2023 = {
  source_id: 70,
  data_id_code: 'nsidc_shemis_seaice_2023',
  dataset_year: 2023,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.nsidc_shemis_seaice_2023,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [0, 1, 253, 254, 255],
  pixel_value: [0, 139, 0, 0, 0],
  efg_names: ['No data', 'Sea ice', 'No data', 'No data', 'No data'],
  efg_codes: ['0', 'M2.5', '0', '0', '0']
};

//nswgov_nsw_veg_2012
var nswgov_nsw_veg_2012 = {
  source_id: 213,
  data_id_code: 'nswgov_nsw_veg_2012',
  dataset_year: 2012,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.nswgov_nsw_veg_2012,
  band_layer_name: [''],
  in_class_field_name: ['ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName', 'ClassName'],
  in_class_value: ['Aeolian Chenopod Shrublands', 'Alpine Bogs and Fens', 'Alpine Fjaeldmarks', 'Alpine Heaths', 'Alpine Herbfields', 'Brigalow Clay Plain Woodlands', 'Central Gorge Dry Sclerophyll Forests', 'Clarence Dry Sclerophyll Forests', 'Cleared', 'Coastal Dune Dry Sclerophyll Forests', 'Coastal Floodplain Forests', 'Coastal Freshwater Lagoons and Floodplain Meadows', 'Coastal Headland and Foredune Scrubs', 'Coastal Heath Swamps', 'Coastal Swamp Forests', 'Coastal Valley Grassy Woodlands', 'Cool Temperate Rainforests', 'Cumberland Dry Sclerophyll Forests', 'Desert Woodlands', 'Dry Rainforests', 'Dune Mallee Woodlands', 'Eastern Riverine Forests', 'Floodplain Transition Woodlands', 'Floodplain-Estuarine Transition Forests', 'Gibber Chenopod Shrublands', 'Gibber Transition Shrublands', 'Hunter-Macleay Dry Sclerophyll Forests', 'Inland Floodplain Shrublands', 'Inland Floodplain Swamps', 'Inland Floodplain Woodlands', 'Inland Riverine Forests', 'Inland Rocky Hill Woodlands', 'Inland Saline Lakes', 'Littoral Rainforests', 'Mangrove Swamps', 'Maritime Grasslands', 'Montane Bogs and Fens', 'Montane Lakes', 'Montane Wet Sclerophyll Forests', 'New England Dry Sclerophyll Forests', 'New England Grassy Woodlands', 'North Coast Dry Sclerophyll Forests', 'North Coast Wet Sclerophyll Forests', 'North-west Alluvial Sand Woodlands', 'North-west Floodplain Woodlands', 'North-west Plain Shrublands', 'North-west Slopes Dry Sclerophyll Woodlands', 'Northern Escarpment Dry Sclerophyll Forests', 'Northern Escarpment Wet Sclerophyll Forests', 'Northern Gorge Dry Sclerophyll Forests', 'Northern Hinterland Wet Sclerophyll Forests', 'Northern Montane Heaths', 'Northern Tableland Dry Sclerophyll Forests', 'Northern Tableland Wet Sclerophyll Forests', 'Northern Warm Temperate Rainforests', 'Oceanic Cloud Forests', 'Oceanic Rainforests', 'Pilliga Outwash Dry Sclerophyll Forests', 'Riverine Chenopod Shrublands', 'Riverine Plain Grasslands', 'Riverine Plain Woodlands', 'Riverine Sandhill Woodlands', 'Saltmarshes', 'Sand Plain Mallee Woodlands', 'Sand Plain Mulga Shrublands', 'Seagrass Meadows', 'Semi-arid Floodplain Grasslands', 'Semi-arid Sand Plain Woodlands', 'South Coast Heaths', 'South Coast Sands Dry Sclerophyll Forests', 'South Coast Wet Sclerophyll Forests', 'South East Dry Sclerophyll Forests', 'Southern Escarpment Wet Sclerophyll Forests', 'Southern Hinterland Dry Sclerophyll Forests', 'Southern Lowland Wet Sclerophyll Forests', 'Southern Montane Heaths', 'Southern Riverina Grasslands', 'Southern Tableland Dry Sclerophyll Forests', 'Southern Tableland Grassy Woodlands', 'Southern Tableland Wet Sclerophyll Forests', 'Southern Warm Temperate Rainforests', 'Southern Wattle Dry Sclerophyll Forests', 'Stony Desert Mulga Shrublands', 'Subalpine Woodlands', 'Subtropical Rainforests', 'Subtropical Semi-arid Woodlands', 'Sydney Coastal Dry Sclerophyll Forests', 'Sydney Coastal Heaths', 'Sydney Hinterland Dry Sclerophyll Forests', 'Sydney Montane Dry Sclerophyll Forests', 'Sydney Montane Heaths', 'Sydney Sand Flats Dry Sclerophyll Forests', 'Tableland Clay Grassy Woodlands', 'Temperate Montane Grasslands', 'Temperate Swamp Forests', 'Upper Riverina Dry Sclerophyll Forests', 'Wadi Woodlands', 'Wallum Sand Heaths', 'Western Peneplain Woodlands', 'Western Slopes Dry Sclerophyll Forests', 'Western Slopes Grasslands', 'Western Slopes Grassy Woodlands', 'Western Vine Thickets', 'Yetman Dry Sclerophyll Forests'],
  pixel_value: [30, 75, 41, 41, 41, 2, 12, 12, 255, 12, 71, 93, 17, 75, 71, 25, 9, 12, 32, 2, 12, 71, 25, 71, 30, 32, 12, 74, 73, 74, 71, 12, 98, 2, 169, 163, 75, 93, 11, 12, 25, 12, 11, 12, 74, 32, 12, 12, 11, 12, 11, 17, 12, 11, 10, 3, 1, 12, 30, 26, 30, 32, 170, 12, 32, 120, 26, 30, 17, 12, 11, 12, 11, 12, 11, 17, 26, 12, 25, 11, 10, 12, 32, 25, 1, 24, 12, 17, 12, 12, 17, 12, 25, 26, 71, 12, 74, 17, 12, 12, 26, 25, 2, 12],
  efg_names: ['Semi-desert steppe', 'Boreal, temperate and montane peat bogs', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Tropical/Subtropical dry forests and thickets', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Not referable', 'Temperate pyric sclerophyll forests and woodlands', 'Subtropical/temperate forested wetlands', 'Small permanent freshwater lakes', 'Seasonally dry temperate heath and shrublands', 'Boreal, temperate and montane peat bogs', 'Subtropical/temperate forested wetlands', 'Temperate woodlands', 'Oceanic cool temperate rainforests', 'Temperate pyric sclerophyll forests and woodlands', 'Sclerophyll hot deserts and semi-deserts', 'Tropical/Subtropical dry forests and thickets', 'Temperate pyric sclerophyll forests and woodlands', 'Subtropical/temperate forested wetlands', 'Temperate woodlands', 'Subtropical/temperate forested wetlands', 'Semi-desert steppe', 'Sclerophyll hot deserts and semi-deserts', 'Temperate pyric sclerophyll forests and woodlands', 'Episodic arid floodplains', 'Seasonal floodplain marshes', 'Episodic arid floodplains', 'Subtropical/temperate forested wetlands', 'Temperate pyric sclerophyll forests and woodlands', 'Ephemeral salt lakes', 'Tropical/Subtropical dry forests and thickets', 'Intertidal forests and shrublands', 'Coastal shrublands and grasslands', 'Boreal, temperate and montane peat bogs', 'Small permanent freshwater lakes', 'Temperate pyric humid forests', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric humid forests', 'Temperate pyric sclerophyll forests and woodlands', 'Episodic arid floodplains', 'Sclerophyll hot deserts and semi-deserts', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric humid forests', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric humid forests', 'Seasonally dry temperate heath and shrublands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric humid forests', 'Warm temperate laurophyll forests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical lowland rainforests', 'Temperate pyric sclerophyll forests and woodlands', 'Semi-desert steppe', 'Temperate subhumid grasslands', 'Semi-desert steppe', 'Sclerophyll hot deserts and semi-deserts', 'Coastal saltmarshes and reedbeds', 'Temperate pyric sclerophyll forests and woodlands', 'Sclerophyll hot deserts and semi-deserts', 'Seagrass meadows', 'Temperate subhumid grasslands', 'Semi-desert steppe', 'Seasonally dry temperate heath and shrublands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric humid forests', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric humid forests', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric humid forests', 'Seasonally dry temperate heath and shrublands', 'Temperate subhumid grasslands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate woodlands', 'Temperate pyric humid forests', 'Warm temperate laurophyll forests', 'Temperate pyric sclerophyll forests and woodlands', 'Sclerophyll hot deserts and semi-deserts', 'Temperate woodlands', 'Tropical/Subtropical lowland rainforests', 'Hummock savannas', 'Temperate pyric sclerophyll forests and woodlands', 'Seasonally dry temperate heath and shrublands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Seasonally dry temperate heath and shrublands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Subtropical/temperate forested wetlands', 'Temperate pyric sclerophyll forests and woodlands', 'Episodic arid floodplains', 'Seasonally dry temperate heath and shrublands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate subhumid grasslands', 'Temperate woodlands', 'Tropical/Subtropical dry forests and thickets', 'Temperate pyric sclerophyll forests and woodlands'],
  efg_codes: ['T5.1', 'TF1.6', 'T6.4', 'T6.4', 'T6.4', 'T1.2', 'T2.6', 'T2.6', 'NOTREF', 'T2.6', 'TF1.2', 'F2.2', 'T3.2', 'TF1.6', 'TF1.2', 'T4.4', 'T2.3', 'T2.6', 'T5.3', 'T1.2', 'T2.6', 'TF1.2', 'T4.4', 'TF1.2', 'T5.1', 'T5.3', 'T2.6', 'TF1.5', 'TF1.4', 'TF1.5', 'TF1.2', 'T2.6', 'F2.7', 'T1.2', 'MFT1.2', 'MT2.1', 'TF1.6', 'F2.2', 'T2.5', 'T2.6', 'T4.4', 'T2.6', 'T2.5', 'T2.6', 'TF1.5', 'T5.3', 'T2.6', 'T2.6', 'T2.5', 'T2.6', 'T2.5', 'T3.2', 'T2.6', 'T2.5', 'T2.4', 'T1.3', 'T1.1', 'T2.6', 'T5.1', 'T4.5', 'T5.1', 'T5.3', 'MFT1.3', 'T2.6', 'T5.3', 'M1.1', 'T4.5', 'T5.1', 'T3.2', 'T2.6', 'T2.5', 'T2.6', 'T2.5', 'T2.6', 'T2.5', 'T3.2', 'T4.5', 'T2.6', 'T4.4', 'T2.5', 'T2.4', 'T2.6', 'T5.3', 'T4.4', 'T1.1', 'T4.3', 'T2.6', 'T3.2', 'T2.6', 'T2.6', 'T3.2', 'T2.6', 'T4.4', 'T4.5', 'TF1.2', 'T2.6', 'TF1.5', 'T3.2', 'T2.6', 'T2.6', 'T4.5', 'T4.4', 'T1.2', 'T2.6']
};

//nust_namibia_eco_2026
var nust_namibia_eco_2026 = {
  source_id: 366,
  data_id_code: 'nust_namibia_eco_2026',
  dataset_year: 2019,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.nust_namibia_eco_2026,
  band_layer_name: [''],
  in_class_field_name: ['MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode', 'MapCode'],
  in_class_value: ['TWkrm', 'TWorm', 'Lsh', 'Lwb', 'BTrb', 'BTsm', 'CScm', 'CSmo', 'CSmp', 'CSsm', 'DGbv', 'DGgwp', 'DGkv', 'DGvn', 'DGwk', 'DSck', 'DSep', 'DSgs', 'DShbv', 'DSka', 'DSkh', 'DSkp', 'DSkr', 'DSlk', 'DSmr', 'DSnr', 'DSop', 'DSot', 'DSotj', 'DSsp', 'DSuo', 'DSwk', 'FPch', 'FPkw', 'FPll', 'FPnr', 'FPok', 'FPop', 'FPzf', 'HDah', 'HDbs', 'HDccp', 'HDcpi', 'HDcpp', 'HDei', 'HDgt', 'HDhbv', 'HDlf', 'HDluv', 'HDmb', 'HDncp', 'HDnpp', 'HDnsp', 'HDrg', 'HDrv', 'HDsbv', 'HGkv', 'HGom', 'HGot', 'KDaa', 'KDas', 'KDfsh', 'KDne', 'KDov', 'KVmt', 'KVtp', 'KWbw', 'KWiw', 'KWk', 'KWkr', 'KWmw', 'KWok', 'KWzt', 'Lnn', 'Lop', 'MGg', 'MGk', 'MGs', 'MPck', 'MPdg', 'MPee', 'MPes', 'MPhbv', 'MPhf', 'MPkm', 'MPnk', 'MPop', 'MPsk', 'MPsw', 'MPuh', 'MPuv', 'MVah', 'MVam', 'MVba', 'MVbr', 'MVdg', 'MVer', 'MVkh', 'MVkk', 'MVkm', 'MVnk', 'MVom', 'MVop', 'MVov', 'MVp', 'MVsk', 'MVsw', 'MVwb', 'MVwe', 'MVwt', 'MVxm', 'MVz', 'NKak', 'NKap', 'NKbbv', 'NKbk', 'NKbp', 'NKhp', 'NKkbv', 'NKkkm', 'NKkkv', 'NKkm', 'NKkp', 'NKmp', 'NKsp', 'NKte', 'NKuk', 'NKwp', 'NScd', 'NSed', 'NShv', 'NSkd', 'NSne', 'NSob', 'NSrk', 'NStd', 'Pa', 'Pbl', 'Pbp', 'Pd', 'Pet', 'Pgp', 'Php', 'Pk', 'Pop', 'Psk', 'Pw', 'RG', 'RO', 'RVc', 'RVka', 'RVkk', 'RVkv', 'RVoo', 'RVs', 'RVw', 'RZ', 'Rku', 'Rkw', 'SGan', 'SGek', 'SGgm', 'SGok', 'SGos', 'SKam', 'SKarm', 'SKbb', 'SKbf', 'SKcsp', 'SKdw', 'SKei', 'SKgt', 'SKhm', 'SKkh', 'SKkk', 'SKlp', 'SKnbv', 'SKnk', 'SKnsp', 'SKob', 'SKocp', 'SKov', 'SKpi', 'SKsc', 'SKsm', 'SKss', 'SVds', 'SVet', 'SVmb', 'SVmd', 'SVob', 'SVom', 'SVos', 'TBbt', 'TBdc', 'TBee', 'TBek', 'TBhf', 'TBnk', 'TBoo', 'TBot', 'TBrc', 'TBrk', 'TBsk', 'TBso', 'ZMmk', 'ZMmw'],
  pixel_value: [116, 116, 117, 117, 170, 170, 255, 22, 22, 22, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 73, 73, 73, 73, 73, 73, 73, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 74, 74, 74, 34, 34, 34, 34, 34, 22, 22, 23, 23, 23, 23, 23, 23, 23, 94, 94, 26, 26, 26, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 255, 22, 22, 30, 30, 30, 30, 30, 30, 30, 31, 30, 30, 30, 30, 30, 30, 30, 30, 34, 34, 34, 34, 34, 34, 34, 34, 22, 98, 98, 98, 98, 98, 98, 98, 98, 98, 98, 82, 82, 22, 22, 22, 22, 22, 22, 22, 82, 82, 82, 74, 74, 74, 74, 74, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 23, 23, 23, 23, 23, 23, 23, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22],
  efg_names: ['Permanently open riverine estuaries and bays', 'Permanently open riverine estuaries and bays', 'Intermittently closed and open lakes and lagoons', 'Intermittently closed and open lakes and lagoons', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Not referable', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Trophic savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Seasonal freshwater lakes', 'Seasonal freshwater lakes', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Not referable', 'Trophic savannas', 'Trophic savannas', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Succulent or Thorny deserts and semi-deserts', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Trophic savannas', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Ephemeral salt lakes', 'Permanent lowland rivers', 'Permanent lowland rivers', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Permanent lowland rivers', 'Permanent lowland rivers', 'Permanent lowland rivers', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Episodic arid floodplains', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Hyper-arid deserts', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas'],
  efg_codes: ['FM1.2', 'FM1.2', 'FM1.3', 'FM1.3', 'MFT1.3', 'MFT1.3', 'NOTREF', 'T4.1', 'T4.1', 'T4.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'TF1.4', 'TF1.4', 'TF1.4', 'TF1.4', 'TF1.4', 'TF1.4', 'TF1.4', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'TF1.5', 'TF1.5', 'TF1.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T4.1', 'T4.1', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'F2.3', 'F2.3', 'T4.5', 'T4.5', 'T4.5', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'NOTREF', 'T4.1', 'T4.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.2', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T4.1', 'F2.7', 'F2.7', 'F2.7', 'F2.7', 'F2.7', 'F2.7', 'F2.7', 'F2.7', 'F2.7', 'F2.7', 'F1.2', 'F1.2', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'F1.2', 'F1.2', 'F1.2', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'TF1.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T5.5', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.1']
};

//sanbi_sthafrica_eco_2022
var sanbi_sthafrica_eco_2022 = {
  source_id: 180,
  data_id_code: 'sanbi_sthafrica_eco_2022',
  dataset_year: 2018,
  vector_raster: 'Raster Dataset',
  ee_asset_id: repository.data_catalogue.sanbi_sthafrica_eco_2022,
  band_layer_name: [''],
  in_class_field_name: ['efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code', 'efg_code'],
  in_class_value: ['F2.2', 'F3.2', 'FM1.2', 'FM1.3', 'M1.2', 'M1.3', 'M1.5', 'M1.6', 'M1.7', 'M1.8', 'M3.1', 'M3.2', 'M3.3', 'M3.4', 'M3.5', 'MFT1.2', 'MT1.1', 'MT1.3', 'MT1.4', 'MT2.1', 'T1.2', 'T2.4', 'T3.1', 'T3.2', 'T4.1', 'T4.2', 'T4.5', 'T5.1', 'T5.2', 'T5.5', 'T7.1', 'T7.3', 'T7.4', 'T7.5', 'TF1.1'],
  pixel_value: [93, 108, 116, 117, 121, 122, 124, 125, 126, 127, 143, 144, 145, 146, 147, 169, 157, 159, 160, 163, 2, 10, 16, 17, 22, 23, 26, 30, 31, 34, 46, 48, 49, 50, 70],
  efg_names: ['Small permanent freshwater lakes', 'Constructed lacustrine wetlands', 'Permanently open riverine estuaries and bays', 'Intermittently closed and open lakes and lagoons', 'Kelp forests', 'Photic coral reefs', 'Photo-limited marine animal forests', 'Subtidal rocky reefs', 'Subtidal sand beds', 'Subtidal mud plains', 'Continental and island slopes', 'Submarine canyons', 'Abyssal plains', 'Seamounts, ridges and plateaus', 'Deepwater biogenic beds', 'Intertidal forests and shrublands', 'Rocky shorelines', 'Sandy shorelines', 'Boulder and cobble shores', 'Coastal shrublands and grasslands', 'Tropical/Subtropical dry forests and thickets', 'Warm temperate laurophyll forests', 'Seasonally dry tropical shrublands', 'Seasonally dry temperate heath and shrublands', 'Trophic savannas', 'Pyric tussock savannas', 'Temperate subhumid grasslands', 'Semi-desert steppe', 'Succulent or Thorny deserts and semi-deserts', 'Hyper-arid deserts', 'Annual croplands', 'Plantations', 'Urban and industrial ecosystems', 'Derived semi-natural pastures and old fields', 'Tropical flooded forests and peat forests'],
  efg_codes: ['F2.2', 'F3.2', 'FM1.2', 'FM1.3', 'M1.2', 'M1.3', 'M1.5', 'M1.6', 'M1.7', 'M1.8', 'M3.1', 'M3.2', 'M3.3', 'M3.4', 'M3.5', 'MFT1.2', 'MT1.1', 'MT1.3', 'MT1.4', 'MT2.1', 'T1.2', 'T2.4', 'T3.1', 'T3.2', 'T4.1', 'T4.2', 'T4.5', 'T5.1', 'T5.2', 'T5.5', 'T7.1', 'T7.3', 'T7.4', 'T7.5', 'TF1.1']
};

//sbi_italy_eco_2021
var sbi_italy_eco_2021 = {
  source_id: 28,
  data_id_code: 'sbi_italy_eco_2021',
  dataset_year: 2018,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.sbi_italy_eco_2021,
  band_layer_name: [''],
  in_class_field_name: ['Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi', 'Ecosistemi'],
  in_class_value: ['A1', 'A2', 'A3', 'B1', 'B10', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'C1', 'C10', 'C11', 'C12', 'C13', 'C14', 'C15', 'C16', 'C17', 'C18', 'C19', 'C2', 'C20', 'C21', 'C22', 'C23', 'C24', 'C25', 'C26', 'C27', 'C28', 'C29', 'C3', 'C30', 'C31', 'C32', 'C33', 'C34', 'C35', 'C36', 'C37', 'C38', 'C39', 'C4', 'C40', 'C41', 'C42', 'C43', 'C5', 'C6', 'C7a', 'C7b', 'C8', 'C9', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'G1', 'G10', 'G11', 'G12', 'G13', 'G14', 'G15', 'G16', 'G17', 'G18', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9'],
  pixel_value: [49, 49, 49, 46, 48, 109, 48, 48, 48, 48, 47, 48, 48, 12, 8, 25, 25, 25, 25, 8, 8, 8, 8, 8, 12, 8, 8, 8, 8, 8, 8, 71, 71, 71, 71, 12, 255, 255, 255, 255, 12, 12, 12, 7, 7, 7, 12, 7, 7, 7, 255, 8, 8, 8, 8, 8, 8, 255, 50, 50, 255, 50, 50, 50, 50, 41, 50, 50, 255, 255, 50, 17, 17, 163, 163, 163, 39, 255, 19, 38, 255, 255, 255, 255, 255, 255, 255, 117, 117, 117, 255, 255, 255, 170, 170, 170, 255, 255],
  efg_names: ['Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Annual croplands', 'Plantations', 'Rice paddies', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Sown pastures and fields', 'Plantations', 'Plantations', 'Temperate pyric sclerophyll forests and woodlands', 'Deciduous temperate forests', 'Temperate woodlands', 'Temperate woodlands', 'Temperate woodlands', 'Temperate woodlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Temperate pyric sclerophyll forests and woodlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Temperate pyric sclerophyll forests and woodlands', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Temperate pyric sclerophyll forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Not referable', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Not referable', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Temperate alpine grasslands and shrublands', 'Derived semi-natural pastures and old fields', 'Derived semi-natural pastures and old fields', 'Not referable', 'Not referable', 'Derived semi-natural pastures and old fields', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Young rocky pavements, lava flows and screes', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Intermittently closed and open lakes and lagoons', 'Intermittently closed and open lakes and lagoons', 'Intermittently closed and open lakes and lagoons', 'Not referable', 'Not referable', 'Not referable', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Coastal saltmarshes and reedbeds', 'Not referable', 'Not referable'],
  efg_codes: ['T7.4', 'T7.4', 'T7.4', 'T7.1', 'T7.3', 'F3.3', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T7.2', 'T7.3', 'T7.3', 'T2.6', 'T2.2', 'T4.4', 'T4.4', 'T4.4', 'T4.4', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.6', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'TF1.2', 'TF1.2', 'TF1.2', 'TF1.2', 'T2.6', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'T2.6', 'T2.6', 'T2.6', 'T2.1', 'T2.1', 'T2.1', 'T2.6', 'T2.1', 'T2.1', 'T2.1', 'NOTREF', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'NOTREF', 'T7.5', 'T7.5', 'NOTREF', 'T7.5', 'T7.5', 'T7.5', 'T7.5', 'T6.4', 'T7.5', 'T7.5', 'NOTREF', 'NOTREF', 'T7.5', 'T3.2', 'T3.2', 'MT2.1', 'MT2.1', 'MT2.1', 'T6.2', 'NOTREF', 'T3.4', 'T6.1', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'FM1.3', 'FM1.3', 'FM1.3', 'NOTREF', 'NOTREF', 'NOTREF', 'MFT1.3', 'MFT1.3', 'MFT1.3', 'NOTREF', 'NOTREF']
};

//statcan_can_lcov_2025
var statcan_can_lcov_2025 = {
  source_id: 497,
  data_id_code: 'statcan_can_lcov_2025',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.statcan_can_lcov_2025,
  band_layer_name: [''],
  in_class_field_name: ['Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value', 'Value'],
  in_class_value: [0, 1, 10, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 11, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 12, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 13, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 14, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 15, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 16, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 17, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 18, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 19, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 2, 20, 200, 201, 202, 203, 204, 205, 206, 207, 208, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 7, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 8, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 9, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99],
  pixel_value: [0, 38, 255, 7, 18, 255, 18, 7, 7, 18, 41, 40, 7, 49, 39, 41, 7, 7, 7, 255, 255, 7, 7, 7, 40, 7, 7, 7, 41, 39, 7, 26, 7, 7, 7, 40, 7, 40, 7, 7, 30, 30, 30, 30, 30, 30, 255, 26, 26, 25, 26, 25, 26, 9, 9, 9, 9, 41, 9, 9, 25, 25, 26, 26, 26, 26, 26, 26, 40, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 39, 26, 26, 26, 26, 26, 26, 8, 8, 71, 8, 40, 71, 8, 8, 255, 8, 8, 71, 26, 26, 7, 40, 8, 8, 26, 7, 7, 26, 26, 26, 26, 26, 39, 40, 8, 26, 8, 71, 71, 8, 8, 8, 8, 255, 7, 7, 7, 255, 7, 255, 40, 40, 39, 40, 41, 7, 7, 40, 7, 40, 7, 255, 7, 255, 41, 7, 7, 7, 7, 40, 41, 7, 40, 39, 40, 7, 7, 46, 39, 38, 38, 38, 7, 7, 7, 40, 255, 255, 7, 39, 41, 41, 39, 7, 7, 9, 40, 9, 7, 9, 9, 9, 7, 40, 9, 7, 7, 40, 7, 39, 41, 7, 7, 7, 7, 7, 7, 7, 255, 7, 7, 7, 7, 7, 7, 26, 7, 7, 7],
  efg_names: ['No data', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Cool temperate heathlands', 'Not referable', 'Cool temperate heathlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Cool temperate heathlands', 'Temperate alpine grasslands and shrublands', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Urban and industrial ecosystems', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Temperate alpine grasslands and shrublands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Temperate alpine grasslands and shrublands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Boreal and temperate high montane forests and woodlands', 'Temperate subhumid grasslands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Semi-desert steppe', 'Not referable', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Temperate alpine grasslands and shrublands', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Temperate woodlands', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Polar tundra and deserts', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Polar tundra and deserts', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Not referable', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Temperate subhumid grasslands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Deciduous temperate forests', 'Temperate subhumid grasslands', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Temperate alpine grasslands and shrublands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Temperate alpine grasslands and shrublands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Temperate alpine grasslands and shrublands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Annual croplands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Ice sheets, glaciers and perennial snowfields', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Oceanic cool temperate rainforests', 'Polar tundra and deserts', 'Oceanic cool temperate rainforests', 'Boreal and temperate high montane forests and woodlands', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Oceanic cool temperate rainforests', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Polar tundra and deserts', 'Boreal and temperate high montane forests and woodlands', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Temperate alpine grasslands and shrublands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Temperate subhumid grasslands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands'],
  efg_codes: ['0', 'T6.1', 'NOTREF', 'T2.1', 'T3.3', 'NOTREF', 'T3.3', 'T2.1', 'T2.1', 'T3.3', 'T6.4', 'T6.3', 'T2.1', 'T7.4', 'T6.2', 'T6.4', 'T2.1', 'T2.1', 'T2.1', 'NOTREF', 'NOTREF', 'T2.1', 'T2.1', 'T2.1', 'T6.3', 'T2.1', 'T2.1', 'T2.1', 'T6.4', 'T6.2', 'T2.1', 'T4.5', 'T2.1', 'T2.1', 'T2.1', 'T6.3', 'T2.1', 'T6.3', 'T2.1', 'T2.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'T5.1', 'NOTREF', 'T4.5', 'T4.5', 'T4.4', 'T4.5', 'T4.4', 'T4.5', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T6.4', 'T2.3', 'T2.3', 'T4.4', 'T4.4', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T6.3', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T6.2', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T2.2', 'T2.2', 'TF1.2', 'T2.2', 'T6.3', 'TF1.2', 'T2.2', 'T2.2', 'NOTREF', 'T2.2', 'T2.2', 'TF1.2', 'T4.5', 'T4.5', 'T2.1', 'T6.3', 'T2.2', 'T2.2', 'T4.5', 'T2.1', 'T2.1', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T6.2', 'T6.3', 'T2.2', 'T4.5', 'T2.2', 'TF1.2', 'TF1.2', 'T2.2', 'T2.2', 'T2.2', 'T2.2', 'NOTREF', 'T2.1', 'T2.1', 'T2.1', 'NOTREF', 'T2.1', 'NOTREF', 'T6.3', 'T6.3', 'T6.2', 'T6.3', 'T6.4', 'T2.1', 'T2.1', 'T6.3', 'T2.1', 'T6.3', 'T2.1', 'NOTREF', 'T2.1', 'NOTREF', 'T6.4', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T6.3', 'T6.4', 'T2.1', 'T6.3', 'T6.2', 'T6.3', 'T2.1', 'T2.1', 'T7.1', 'T6.2', 'T6.1', 'T6.1', 'T6.1', 'T2.1', 'T2.1', 'T2.1', 'T6.3', 'NOTREF', 'NOTREF', 'T2.1', 'T6.2', 'T6.4', 'T6.4', 'T6.2', 'T2.1', 'T2.1', 'T2.3', 'T6.3', 'T2.3', 'T2.1', 'T2.3', 'T2.3', 'T2.3', 'T2.1', 'T6.3', 'T2.3', 'T2.1', 'T2.1', 'T6.3', 'T2.1', 'T6.2', 'T6.4', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'NOTREF', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T4.5', 'T2.1', 'T2.1', 'T2.1']
};

//statcan_can_marine_2023
var statcan_can_marine_2023 = {
  source_id: 498,
  data_id_code: 'statcan_can_marine_2023',
  dataset_year: 2023,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.statcan_can_marine_2023,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [1, 11, 12, 13, 2, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 4, 5],
  pixel_value: [170, 255, 125, 126, 120, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 120, 121, 124],
  efg_names: ['Coastal saltmarshes and reedbeds', 'Not referable', 'Subtidal rocky reefs', 'Subtidal sand beds', 'Seagrass meadows', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Seagrass meadows', 'Kelp forests', 'Photo-limited marine animal forests'],
  efg_codes: ['MFT1.3', 'NOTREF', 'M1.6', 'M1.7', 'M1.1', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'M1.1', 'M1.2', 'M1.5']
};

//syke_finland_eco_2018b
var syke_finland_eco_2018b = {
  source_id: 174,
  data_id_code: 'syke_finland_eco_2018b',
  dataset_year: 2017,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.syke_finland_eco_2018b,
  band_layer_name: [''],
  in_class_field_name: ['LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUtyyppi', 'LuTUkoodi', 'LuTUkoodi', 'LuTUkoodi', 'LuTUkoodi', 'LuTUkoodi', 'LuTUkoodi', 'LuTUkoodi', 'LuTUkoodi'],
  in_class_value: ['Keskikokoiset humusjärvet', 'LuTU-tyypittelyssä kuuluu lampiin, alle 10 ha', 'LuTU-tyyppi ei tiedossa', 'Matalat humusjärvet', 'Matalat runsashumuksiset järvet', 'Matalat vähähumuksiset järvet', 'Pienet humusjärvet', 'Pienet ja keskikokoiset vähähumuksiset järvet', 'Pohjois-Lapin järvet', 'Runsashumuksiset järvet', 'Runsaskalkkiset järvet', 'Runsasravinteiset järvet', 'Suuret humusjärvet', 'Suuret vähähumuksiset järvet', 'Voimakkaasti pohjavesivaikutteiset järvet', 'T01.01.01', 'T01.01.02', 'T01.01.03', 'T01.02.02', 'T01.02.03', 'T01.03.01', 'T01.03.02', 'T01.03.03'],
  pixel_value: [95, 255, 255, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 7, 7, 7, 7, 7, 7, 7, 7],
  efg_names: ['Freeze-thaw freshwater lakes', 'Not referable', 'Not referable', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Freeze-thaw freshwater lakes', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands'],
  efg_codes: ['F2.4', 'NOTREF', 'NOTREF', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'F2.4', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1']
};

//syke_finland_forest_2021
var syke_finland_forest_2021 = {
  source_id: 229,
  data_id_code: 'syke_finland_forest_2021',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.syke_finland_forest_2021,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 2, 3, 4, 5, 6],
  pixel_value: [255, 7, 7, 7, 7, 7],
  efg_names: ['Not referable', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands'],
  efg_codes: ['NOTREF', 'T2.1', 'T2.1', 'T2.1', 'T2.1', 'T2.1']
};

//sysu_arctic_lcov_2022
var sysu_arctic_lcov_2022 = {
  source_id: 315,
  data_id_code: 'sysu_arctic_lcov_2022',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.sysu_arctic_lcov_2022,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 2, 3, 4, 5, 6, 7, 8, 9, 1, 10, 2, 3, 4, 5, 6, 7, 8, 9, 1, 10, 2, 3, 4, 5, 6, 7, 8, 9, 1, 10, 2, 3, 4, 5, 6, 7, 8, 9, 1, 10, 2, 3, 4, 5, 6, 7, 8, 9, 1, 10, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [255, 38, 255, 40, 40, 255, 255, 39, 49, 39, 255, 38, 255, 40, 255, 255, 255, 39, 49, 39, 255, 38, 255, 40, 40, 255, 255, 39, 49, 39, 255, 38, 255, 40, 40, 255, 255, 255, 49, 39, 255, 38, 255, 40, 40, 255, 255, 39, 49, 39, 255, 38, 255, 40, 40, 255, 255, 39, 49, 255],
  efg_names: ['Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Urban and industrial ecosystems', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Not referable', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Urban and industrial ecosystems', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Urban and industrial ecosystems', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Not referable', 'Urban and industrial ecosystems', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Urban and industrial ecosystems', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Not referable', 'Not referable', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Urban and industrial ecosystems', 'Not referable'],
  efg_codes: ['NOTREF', 'T6.1', 'NOTREF', 'T6.3', 'T6.3', 'NOTREF', 'NOTREF', 'T6.2', 'T7.4', 'T6.2', 'NOTREF', 'T6.1', 'NOTREF', 'T6.3', 'NOTREF', 'NOTREF', 'NOTREF', 'T6.2', 'T7.4', 'T6.2', 'NOTREF', 'T6.1', 'NOTREF', 'T6.3', 'T6.3', 'NOTREF', 'NOTREF', 'T6.2', 'T7.4', 'T6.2', 'NOTREF', 'T6.1', 'NOTREF', 'T6.3', 'T6.3', 'NOTREF', 'NOTREF', 'NOTREF', 'T7.4', 'T6.2', 'NOTREF', 'T6.1', 'NOTREF', 'T6.3', 'T6.3', 'NOTREF', 'NOTREF', 'T6.2', 'T7.4', 'T6.2', 'NOTREF', 'T6.1', 'NOTREF', 'T6.3', 'T6.3', 'NOTREF', 'NOTREF', 'T6.2', 'T7.4', 'NOTREF']
};

//tohuku_global_mineluse_2026
var tohuku_global_mineluse_2026 = {
  source_id: 435,
  data_id_code: 'tohuku_global_mineluse_2026',
  dataset_year: 2022,
  vector_raster: 'Vectorized raster',
  ee_asset_id: repository.data_catalogue.tohuku_global_mineluse_2026,
  band_layer_name: [''],
  in_class_field_name: ['class_name', 'class_name', 'class_name', 'class_name', 'class_name', 'class_name', 'class_name'],
  in_class_value: ['Bare soil', 'Facility', 'General disturbed land', 'Open pit', 'Vegetation', 'Waste dumping site', 'Water body'],
  pixel_value: [49, 49, 49, 49, 49, 49, 108],
  efg_names: ['Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Urban and industrial ecosystems', 'Constructed lacustrine wetlands'],
  efg_codes: ['T7.4', 'T7.4', 'T7.4', 'T7.4', 'T7.4', 'T7.4', 'F3.2']
};

//tut_tibet_veg_2024
var tut_tibet_veg_2024 = {
  source_id: 374,
  data_id_code: 'tut_tibet_veg_2024',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.tut_tibet_veg_2024,
  band_layer_name: [''],
  in_class_field_name: ['NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [10, 41, 33, 255, 255, 95, 38, 255, 7, 7, 8, 7, 255, 41, 41, 41],
  efg_names: ['Warm temperate laurophyll forests', 'Temperate alpine grasslands and shrublands', 'Cool deserts and semi-deserts', 'Not referable', 'Not referable', 'Freeze-thaw freshwater lakes', 'Ice sheets, glaciers and perennial snowfields', 'Not referable', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Deciduous temperate forests', 'Boreal and temperate high montane forests and woodlands', 'Not referable', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands'],
  efg_codes: ['T2.4', 'T6.4', 'T5.4', 'NOTREF', 'NOTREF', 'F2.4', 'T6.1', 'NOTREF', 'T2.1', 'T2.1', 'T2.2', 'T2.1', 'NOTREF', 'T6.4', 'T6.4', 'T6.4']
};

//ubonn_chile_veg_2022
var ubonn_chile_veg_2022 = {
  source_id: 22,
  data_id_code: 'ubonn_chile_veg_2022',
  dataset_year: 2022,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.ubonn_chile_veg_2022,
  band_layer_name: [''],
  in_class_field_name: ['CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE', 'CODE'],
  in_class_value: ['P1', 'P10', 'P100', 'P101', 'P102', 'P103', 'P104', 'P105', 'P106', 'P107', 'P108', 'P109', 'P11', 'P110', 'P111', 'P112', 'P113', 'P114', 'P115', 'P116', 'P117', 'P118', 'P119', 'P12', 'P120', 'P121', 'P122', 'P123', 'P124', 'P125', 'P13', 'P14', 'P15', 'P16', 'P17', 'P18', 'P19', 'P2', 'P20', 'P21', 'P22', 'P23', 'P24', 'P25', 'P26', 'P27', 'P28', 'P29', 'P3', 'P30', 'P31', 'P32', 'P33', 'P34', 'P35', 'P36', 'P37', 'P38', 'P39', 'P4', 'P40', 'P41', 'P42', 'P43', 'P44', 'P45', 'P46', 'P47', 'P48', 'P49', 'P5', 'P50', 'P51', 'P52', 'P53', 'P54', 'P55', 'P56', 'P57', 'P58', 'P59', 'P6', 'P60', 'P61', 'P62', 'P63', 'P64', 'P65', 'P66', 'P67', 'P68', 'P69', 'P7', 'P70', 'P71', 'P72', 'P73', 'P74', 'P75', 'P76', 'P77', 'P78', 'P79', 'P8', 'P80', 'P81', 'P82', 'P83', 'P84', 'P85', 'P86', 'P87', 'P88', 'P89', 'P9', 'P90', 'P91', 'P92', 'P93', 'P94', 'P95', 'P96', 'P97', 'P98', 'P99'],
  pixel_value: [34, 31, 42, 42, 42, 42, 42, 42, 42, 42, 41, 41, 31, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 31, 41, 41, 26, 26, 26, 26, 31, 31, 31, 31, 31, 31, 31, 34, 31, 31, 31, 30, 31, 31, 31, 2, 2, 2, 34, 2, 2, 2, 2, 2, 2, 17, 17, 17, 17, 34, 17, 17, 17, 17, 17, 17, 9, 9, 9, 9, 30, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 31, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 31, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 31, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 31, 9, 9, 9, 75, 75, 75, 75, 42, 42, 42],
  efg_names: ['Hyper-arid deserts', 'Succulent or Thorny deserts and semi-deserts', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Succulent or Thorny deserts and semi-deserts', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Succulent or Thorny deserts and semi-deserts', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Hyper-arid deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Semi-desert steppe', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Hyper-arid deserts', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Hyper-arid deserts', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Semi-desert steppe', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Succulent or Thorny deserts and semi-deserts', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Succulent or Thorny deserts and semi-deserts', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Succulent or Thorny deserts and semi-deserts', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Succulent or Thorny deserts and semi-deserts', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Oceanic cool temperate rainforests', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields'],
  efg_codes: ['T5.5', 'T5.2', 'T6.5', 'T6.5', 'T6.5', 'T6.5', 'T6.5', 'T6.5', 'T6.5', 'T6.5', 'T6.4', 'T6.4', 'T5.2', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T6.4', 'T5.2', 'T6.4', 'T6.4', 'T4.5', 'T4.5', 'T4.5', 'T4.5', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.2', 'T5.5', 'T5.2', 'T5.2', 'T5.2', 'T5.1', 'T5.2', 'T5.2', 'T5.2', 'T1.2', 'T1.2', 'T1.2', 'T5.5', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T5.5', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T3.2', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T5.1', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T5.2', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T5.2', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T5.2', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T2.3', 'T5.2', 'T2.3', 'T2.3', 'T2.3', 'TF1.6', 'TF1.6', 'TF1.6', 'TF1.6', 'T6.5', 'T6.5', 'T6.5']
};

//ucl_congo_lcov_2012
var ucl_congo_lcov_2012 = {
  source_id: 501,
  data_id_code: 'ucl_congo_lcov_2012',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.ucl_congo_lcov_2012,
  band_layer_name: [''],
  in_class_field_name: ['WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value', 'WB_value'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 17, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [1, 46, 46, 48, 49, 169, 255, 255, 2, 3, 3, 70, 70, 23, 23, 72, 50],
  efg_names: ['Tropical/Subtropical lowland rainforests', 'Annual croplands', 'Annual croplands', 'Plantations', 'Urban and industrial ecosystems', 'Intertidal forests and shrublands', 'Not referable', 'Not referable', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Permanent marshes', 'Derived semi-natural pastures and old fields'],
  efg_codes: ['T1.1', 'T7.1', 'T7.1', 'T7.3', 'T7.4', 'MFT1.2', 'NOTREF', 'NOTREF', 'T1.2', 'T1.3', 'T1.3', 'TF1.1', 'TF1.1', 'T4.2', 'T4.2', 'TF1.3', 'T7.5']
};

//uf_arctic_veg_2022
var uf_arctic_veg_2022 = {
  source_id: 1,
  data_id_code: 'uf_arctic_veg_2022',
  dataset_year: 2009,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.uf_arctic_veg_2022,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [1, 2, 21, 22, 23, 24, 3, 31, 32, 33, 34, 4, 41, 42, 43, 5, 91, 92, 93, 99],
  pixel_value: [40, 40, 40, 40, 40, 40, 39, 40, 40, 40, 40, 39, 76, 75, 75, 39, 95, 0, 38, 0],
  efg_names: ['Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar tundra and deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Boreal and temperate fens', 'Boreal, temperate and montane peat bogs', 'Boreal, temperate and montane peat bogs', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'No data', 'Ice sheets, glaciers and perennial snowfields', 'No data'],
  efg_codes: ['T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.2', 'T6.3', 'T6.3', 'T6.3', 'T6.3', 'T6.2', 'TF1.7', 'TF1.6', 'TF1.6', 'T6.2', 'F2.4', '0', 'T6.1', '0']
};

//uleeds_congo_peat_2022
var uleeds_congo_peat_2022 = {
  source_id: 388,
  data_id_code: 'uleeds_congo_peat_2022',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.uleeds_congo_peat_2022,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [0, 1, 2, 3, 4, 5],
  pixel_value: [0, 0, 0, 0, 70, 70],
  efg_names: ['No data', 'No data', 'No data', 'No data', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests'],
  efg_codes: ['0', '0', '0', '0', 'TF1.1', 'TF1.1']
};

//unc_global_river_2018
var unc_global_river_2018 = {
  source_id: 187,
  data_id_code: 'unc_global_river_2018',
  dataset_year: 2018,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.unc_global_river_2018,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [0, 126, 180, 255, 86],
  pixel_value: [255, 255, 255, 255, 111],
  efg_names: ['Not referable', 'Not referable', 'Not referable', 'Not referable', 'Canals, ditches and drains'],
  efg_codes: ['NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'F3.5']
};

//unsw_antarc_eco_2024
var unsw_antarc_eco_2024 = {
  source_id: 165,
  data_id_code: 'unsw_antarc_eco_2024',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.unsw_antarc_eco_2024,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 11, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 12, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 13, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 14, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 15, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 16, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 18, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 19, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 2, 20, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 21, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 22, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 23, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 24, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 25, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 26, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 27, 270, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 7, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 8, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 9, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99],
  pixel_value: [39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 33, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 40, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 164, 95, 164, 95, 164, 39, 95, 164, 39, 95, 39, 164, 95, 164, 39, 95, 164, 95, 164, 39, 95, 39, 164, 39, 95, 164, 95, 164, 164, 39, 39, 95, 39, 95, 33, 39, 39, 39, 33, 39, 39, 39, 39, 39, 33, 39, 39, 40, 39, 33, 39, 39, 39, 39, 39, 39, 40, 39, 39, 33, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 33, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39],
  efg_names: ['Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Cool deserts and semi-deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Large seabird and pinniped colonies', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Large seabird and pinniped colonies', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Large seabird and pinniped colonies', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Freeze-thaw freshwater lakes', 'Large seabird and pinniped colonies', 'Large seabird and pinniped colonies', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Freeze-thaw freshwater lakes', 'Cool deserts and semi-deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Cool deserts and semi-deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Cool deserts and semi-deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Cool deserts and semi-deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar tundra and deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Cool deserts and semi-deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Cool deserts and semi-deserts', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Polar/alpine cliffs, screes, outcrops and lava flows'],
  efg_codes: ['T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T5.4', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.3', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'MT2.2', 'F2.4', 'MT2.2', 'F2.4', 'MT2.2', 'T6.2', 'F2.4', 'MT2.2', 'T6.2', 'F2.4', 'T6.2', 'MT2.2', 'F2.4', 'MT2.2', 'T6.2', 'F2.4', 'MT2.2', 'F2.4', 'MT2.2', 'T6.2', 'F2.4', 'T6.2', 'MT2.2', 'T6.2', 'F2.4', 'MT2.2', 'F2.4', 'MT2.2', 'MT2.2', 'T6.2', 'T6.2', 'F2.4', 'T6.2', 'F2.4', 'T5.4', 'T6.2', 'T6.2', 'T6.2', 'T5.4', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T5.4', 'T6.2', 'T6.2', 'T6.3', 'T6.2', 'T5.4', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.3', 'T6.2', 'T6.2', 'T5.4', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T5.4', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2', 'T6.2']
};

//unsw_aus_eco_2026
var unsw_aus_eco_2026 = {
  source_id: 574,
  data_id_code: 'unsw_aus_eco_2026',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.unsw_aus_eco_2026,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [1, 10, 107, 109, 11, 110, 111, 116, 12, 126, 157, 158, 159, 16, 163, 164, 169, 17, 170, 19, 2, 23, 24, 25, 26, 3, 30, 32, 35, 4, 41, 46, 47, 48, 49, 50, 70, 71, 72, 73, 74, 75, 76, 81, 82, 84, 85, 86, 9, 93, 94, 96, 98, 99],
  pixel_value: [1, 10, 107, 109, 11, 110, 111, 116, 12, 126, 157, 158, 159, 16, 163, 164, 169, 17, 170, 19, 2, 23, 24, 25, 26, 3, 30, 32, 30, 4, 41, 46, 47, 48, 49, 50, 70, 71, 72, 73, 74, 75, 76, 81, 82, 84, 85, 86, 9, 93, 94, 96, 98, 99],
  efg_names: ['Tropical/Subtropical lowland rainforests', 'Warm temperate laurophyll forests', 'Large reservoirs', 'Rice paddies', 'Temperate pyric humid forests', 'Freshwater aquafarms', 'Canals, ditches and drains', 'Permanently open riverine estuaries and bays', 'Temperate pyric sclerophyll forests and woodlands', 'Subtidal sand beds', 'Rocky shorelines', 'Muddy shorelines', 'Sandy shorelines', 'Seasonally dry tropical shrublands', 'Coastal shrublands and grasslands', 'Large seabird and pinniped colonies', 'Intertidal forests and shrublands', 'Seasonally dry temperate heath and shrublands', 'Coastal saltmarshes and reedbeds', 'Young rocky pavements, lava flows and screes', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Hummock savannas', 'Temperate woodlands', 'Temperate subhumid grasslands', 'Tropical/Subtropical montane rainforests', 'Semi-desert steppe', 'Sclerophyll hot deserts and semi-deserts', 'Semi-desert steppe', 'Tropical heath forests', 'Temperate alpine grasslands and shrublands', 'Annual croplands', 'Sown pastures and fields', 'Plantations', 'Urban and industrial ecosystems', 'Derived semi-natural pastures and old fields', 'Tropical flooded forests and peat forests', 'Subtropical/temperate forested wetlands', 'Permanent marshes', 'Seasonal floodplain marshes', 'Episodic arid floodplains', 'Boreal, temperate and montane peat bogs', 'Boreal and temperate fens', 'Permanent upland streams', 'Permanent lowland rivers', 'Seasonal upland streams', 'Seasonal lowland rivers', 'Episodic arid rivers', 'Oceanic cool temperate rainforests', 'Small permanent freshwater lakes', 'Seasonal freshwater lakes', 'Ephemeral freshwater lakes', 'Ephemeral salt lakes', 'Artesian springs and oases'],
  efg_codes: ['T1.1', 'T2.4', 'F3.1', 'F3.3', 'T2.5', 'F3.4', 'F3.5', 'FM1.2', 'T2.6', 'M1.7', 'MT1.1', 'MT1.2', 'MT1.3', 'T3.1', 'MT2.1', 'MT2.2', 'MFT1.2', 'T3.2', 'MFT1.3', 'T3.4', 'T1.2', 'T4.2', 'T4.3', 'T4.4', 'T4.5', 'T1.3', 'T5.1', 'T5.3', 'T5.1', 'T1.4', 'T6.4', 'T7.1', 'T7.2', 'T7.3', 'T7.4', 'T7.5', 'TF1.1', 'TF1.2', 'TF1.3', 'TF1.4', 'TF1.5', 'TF1.6', 'TF1.7', 'F1.1', 'F1.2', 'F1.4', 'F1.5', 'F1.6', 'T2.3', 'F2.2', 'F2.3', 'F2.5', 'F2.7', 'F2.8']
};

//unsw_myan_eco_2020
var unsw_myan_eco_2020 = {
  source_id: 5,
  data_id_code: 'unsw_myan_eco_2020',
  dataset_year: 2018,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.unsw_myan_eco_2020,
  band_layer_name: [''],
  in_class_field_name: ['Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code', 'Raster code'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 2, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 61, 62, 63, 64, 65, 66, 7, 8, 9, 98],
  pixel_value: [54, 169, 169, 170, 158, 39, 38, 23, 23, 23, 23, 7, 23, 23, 23, 23, 23, 23, 159, 73, 73, 70, 26, 70, 41, 41, 10, 70, 23, 2, 2, 2, 2, 163, 2, 2, 2, 2, 2, 2, 2, 1, 1, 163, 1, 1, 1, 1, 1, 1, 2, 1, 2, 10, 95, 3, 10, 10, 10, 2, 1, 10, 169, 169, 0],
  efg_names: ['Aerobic caves', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'Coastal saltmarshes and reedbeds', 'Muddy shorelines', 'Polar/alpine cliffs, screes, outcrops and lava flows', 'Ice sheets, glaciers and perennial snowfields', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Boreal and temperate high montane forests and woodlands', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Sandy shorelines', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Tropical flooded forests and peat forests', 'Temperate subhumid grasslands', 'Tropical flooded forests and peat forests', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Warm temperate laurophyll forests', 'Tropical flooded forests and peat forests', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Coastal shrublands and grasslands', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Coastal shrublands and grasslands', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Warm temperate laurophyll forests', 'Freeze-thaw freshwater lakes', 'Tropical/Subtropical montane rainforests', 'Warm temperate laurophyll forests', 'Warm temperate laurophyll forests', 'Warm temperate laurophyll forests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Warm temperate laurophyll forests', 'Intertidal forests and shrublands', 'Intertidal forests and shrublands', 'No data'],
  efg_codes: ['S1.1', 'MFT1.2', 'MFT1.2', 'MFT1.3', 'MT1.2', 'T6.2', 'T6.1', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T2.1', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'MT1.3', 'TF1.4', 'TF1.4', 'TF1.1', 'T4.5', 'TF1.1', 'T6.4', 'T6.4', 'T2.4', 'TF1.1', 'T4.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'MT2.1', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.2', 'T1.1', 'T1.1', 'MT2.1', 'T1.1', 'T1.1', 'T1.1', 'T1.1', 'T1.1', 'T1.1', 'T1.2', 'T1.1', 'T1.2', 'T2.4', 'F2.4', 'T1.3', 'T2.4', 'T2.4', 'T2.4', 'T1.2', 'T1.1', 'T2.4', 'MFT1.2', 'MFT1.2', '0']
};

//uq_global_mudflats_2022
var uq_global_mudflats_2022 = {
  source_id: 12,
  data_id_code: 'uq_global_mudflats_2022',
  dataset_year: 2019,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.uq_global_mudflats_2022,
  band_layer_name: [''],
  in_class_field_name: ['classification'],
  in_class_value: [1],
  pixel_value: [158],
  efg_names: ['Muddy shorelines'],
  efg_codes: ['MT1.2']
};

//usda_prico_lcov_2023
var usda_prico_lcov_2023 = {
  source_id: 86,
  data_id_code: 'usda_prico_lcov_2023',
  dataset_year: 2003,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.usda_prico_lcov_2023,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [0, 1, 10, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 11, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 12, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 13, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 14, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 15, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 16, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 17, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 18, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 19, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 2, 20, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 21, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 22, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 23, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 24, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 25, 250, 251, 252, 253, 254, 255, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 7, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 8, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 9, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99],
  pixel_value: [0, 49, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 73, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 158, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 169, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 70, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 0, 0, 0, 0, 0, 0, 159, 255, 255, 3, 46, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 47, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 47, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  efg_names: ['No data', 'Urban and industrial ecosystems', 'Tropical/Subtropical dry forests and thickets', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical dry forests and thickets', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical dry forests and thickets', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical lowland rainforests', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical lowland rainforests', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical lowland rainforests', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical lowland rainforests', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical lowland rainforests', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical montane rainforests', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Seasonal floodplain marshes', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Urban and industrial ecosystems', 'Muddy shorelines', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Intertidal forests and shrublands', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Not referable', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical flooded forests and peat forests', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Not referable', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Not referable', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Sandy shorelines', 'Not referable', 'Not referable', 'Tropical/Subtropical montane rainforests', 'Annual croplands', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Plantations', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Sown pastures and fields', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Sown pastures and fields', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical dry forests and thickets', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical dry forests and thickets', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'Tropical/Subtropical dry forests and thickets', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data', 'No data'],
  efg_codes: ['0', 'T7.4', 'T1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.3', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'TF1.4', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.4', 'MT1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'MFT1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'NOTREF', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'TF1.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'NOTREF', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'NOTREF', '0', '0', '0', '0', '0', '0', 'MT1.3', 'NOTREF', 'NOTREF', 'T1.3', 'T7.1', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.3', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T7.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', 'T1.2', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0']
};

//usgeo_usa_eco_2025
var usgeo_usa_eco_2025 = {
  source_id: 358,
  data_id_code: 'usgeo_usa_eco_2025',
  dataset_year: 2022,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.usgeo_usa_eco_2025,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 11, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 12, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 13, 130, 131, 132, 133, 134, 14, 15, 16, 17, 18, 19, 2, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 7, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 8, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 9, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99],
  pixel_value: [70, 10, 8, 163, 71, 163, 31, 10, 26, 2, 73, 2, 8, 71, 26, 10, 71, 71, 7, 26, 8, 41, 72, 71, 169, 73, 26, 170, 98, 8, 8, 75, 49, 46, 71, 48, 255, 38, 47, 0, 71, 71, 71, 71, 8, 26, 2, 26, 163, 26, 92, 31, 7, 7, 25, 71, 72, 10, 163, 72, 26, 72, 26, 8, 71, 8, 8, 26, 23, 26, 26, 76, 72, 75, 72, 26, 10, 25, 10, 10, 7, 7, 7, 9, 7, 25, 17, 17, 26, 26, 8, 26, 17, 17, 31, 31, 31, 30, 33, 30, 30, 8, 41, 41, 19, 73, 19, 93, 7, 26, 31, 17, 8, 163, 170, 71, 71, 71, 72, 73, 73, 73, 98, 8, 31, 71, 71, 72, 26, 19, 31, 33, 30, 26],
  efg_names: ['Tropical flooded forests and peat forests', 'Warm temperate laurophyll forests', 'Deciduous temperate forests', 'Coastal shrublands and grasslands', 'Subtropical/temperate forested wetlands', 'Coastal shrublands and grasslands', 'Succulent or Thorny deserts and semi-deserts', 'Warm temperate laurophyll forests', 'Temperate subhumid grasslands', 'Tropical/Subtropical dry forests and thickets', 'Seasonal floodplain marshes', 'Tropical/Subtropical dry forests and thickets', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Temperate subhumid grasslands', 'Warm temperate laurophyll forests', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Boreal and temperate high montane forests and woodlands', 'Temperate subhumid grasslands', 'Deciduous temperate forests', 'Temperate alpine grasslands and shrublands', 'Permanent marshes', 'Subtropical/temperate forested wetlands', 'Intertidal forests and shrublands', 'Seasonal floodplain marshes', 'Temperate subhumid grasslands', 'Coastal saltmarshes and reedbeds', 'Ephemeral salt lakes', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Boreal, temperate and montane peat bogs', 'Urban and industrial ecosystems', 'Annual croplands', 'Subtropical/temperate forested wetlands', 'Plantations', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Sown pastures and fields', 'No data', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Temperate subhumid grasslands', 'Tropical/Subtropical dry forests and thickets', 'Temperate subhumid grasslands', 'Coastal shrublands and grasslands', 'Temperate subhumid grasslands', 'Large permanent freshwater lakes', 'Succulent or Thorny deserts and semi-deserts', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Temperate woodlands', 'Subtropical/temperate forested wetlands', 'Permanent marshes', 'Warm temperate laurophyll forests', 'Coastal shrublands and grasslands', 'Permanent marshes', 'Temperate subhumid grasslands', 'Permanent marshes', 'Temperate subhumid grasslands', 'Deciduous temperate forests', 'Subtropical/temperate forested wetlands', 'Deciduous temperate forests', 'Deciduous temperate forests', 'Temperate subhumid grasslands', 'Pyric tussock savannas', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Boreal and temperate fens', 'Permanent marshes', 'Boreal, temperate and montane peat bogs', 'Permanent marshes', 'Temperate subhumid grasslands', 'Warm temperate laurophyll forests', 'Temperate woodlands', 'Warm temperate laurophyll forests', 'Warm temperate laurophyll forests', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Oceanic cool temperate rainforests', 'Boreal and temperate high montane forests and woodlands', 'Temperate woodlands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Temperate subhumid grasslands', 'Temperate subhumid grasslands', 'Deciduous temperate forests', 'Temperate subhumid grasslands', 'Seasonally dry temperate heath and shrublands', 'Seasonally dry temperate heath and shrublands', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Succulent or Thorny deserts and semi-deserts', 'Semi-desert steppe', 'Cool deserts and semi-deserts', 'Semi-desert steppe', 'Semi-desert steppe', 'Deciduous temperate forests', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Young rocky pavements, lava flows and screes', 'Seasonal floodplain marshes', 'Young rocky pavements, lava flows and screes', 'Small permanent freshwater lakes', 'Boreal and temperate high montane forests and woodlands', 'Temperate subhumid grasslands', 'Succulent or Thorny deserts and semi-deserts', 'Seasonally dry temperate heath and shrublands', 'Deciduous temperate forests', 'Coastal shrublands and grasslands', 'Coastal saltmarshes and reedbeds', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Permanent marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Seasonal floodplain marshes', 'Ephemeral salt lakes', 'Deciduous temperate forests', 'Succulent or Thorny deserts and semi-deserts', 'Subtropical/temperate forested wetlands', 'Subtropical/temperate forested wetlands', 'Permanent marshes', 'Temperate subhumid grasslands', 'Young rocky pavements, lava flows and screes', 'Succulent or Thorny deserts and semi-deserts', 'Cool deserts and semi-deserts', 'Semi-desert steppe', 'Temperate subhumid grasslands'],
  efg_codes: ['TF1.1', 'T2.4', 'T2.2', 'MT2.1', 'TF1.2', 'MT2.1', 'T5.2', 'T2.4', 'T4.5', 'T1.2', 'TF1.4', 'T1.2', 'T2.2', 'TF1.2', 'T4.5', 'T2.4', 'TF1.2', 'TF1.2', 'T2.1', 'T4.5', 'T2.2', 'T6.4', 'TF1.3', 'TF1.2', 'MFT1.2', 'TF1.4', 'T4.5', 'MFT1.3', 'F2.7', 'T2.2', 'T2.2', 'TF1.6', 'T7.4', 'T7.1', 'TF1.2', 'T7.3', 'NOTREF', 'T6.1', 'T7.2', '0', 'TF1.2', 'TF1.2', 'TF1.2', 'TF1.2', 'T2.2', 'T4.5', 'T1.2', 'T4.5', 'MT2.1', 'T4.5', 'F2.1', 'T5.2', 'T2.1', 'T2.1', 'T4.4', 'TF1.2', 'TF1.3', 'T2.4', 'MT2.1', 'TF1.3', 'T4.5', 'TF1.3', 'T4.5', 'T2.2', 'TF1.2', 'T2.2', 'T2.2', 'T4.5', 'T4.2', 'T4.5', 'T4.5', 'TF1.7', 'TF1.3', 'TF1.6', 'TF1.3', 'T4.5', 'T2.4', 'T4.4', 'T2.4', 'T2.4', 'T2.1', 'T2.1', 'T2.1', 'T2.3', 'T2.1', 'T4.4', 'T3.2', 'T3.2', 'T4.5', 'T4.5', 'T2.2', 'T4.5', 'T3.2', 'T3.2', 'T5.2', 'T5.2', 'T5.2', 'T5.1', 'T5.4', 'T5.1', 'T5.1', 'T2.2', 'T6.4', 'T6.4', 'T3.4', 'TF1.4', 'T3.4', 'F2.2', 'T2.1', 'T4.5', 'T5.2', 'T3.2', 'T2.2', 'MT2.1', 'MFT1.3', 'TF1.2', 'TF1.2', 'TF1.2', 'TF1.3', 'TF1.4', 'TF1.4', 'TF1.4', 'F2.7', 'T2.2', 'T5.2', 'TF1.2', 'TF1.2', 'TF1.3', 'T4.5', 'T3.4', 'T5.2', 'T5.4', 'T5.1', 'T4.5']
};

//vecea_eastafrica_veg_2011
var vecea_eastafrica_veg_2011 = {
  source_id: 378,
  data_id_code: 'vecea_eastafrica_veg_2011',
  dataset_year: 1970,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.vecea_eastafrica_veg_2011,
  band_layer_name: [''],
  in_class_field_name: ['cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat', 'cat'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 2, 20, 21, 22, 24, 25, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 37, 38, 39, 4, 40, 41, 42, 44, 46, 47, 48, 49, 5, 50, 51, 52, 53, 55, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 72, 73, 74, 75, 77, 78, 79, 8, 81, 82, 83, 84, 85, 86, 87, 88, 89, 9, 90, 91, 92, 93],
  pixel_value: [42, 23, 23, 2, 23, 23, 2, 30, 42, 42, 3, 42, 3, 3, 2, 3, 3, 3, 3, 3, 2, 3, 2, 2, 2, 1, 1, 22, 42, 2, 169, 2, 23, 73, 30, 23, 23, 23, 23, 23, 2, 22, 22, 22, 22, 23, 23, 23, 23, 2, 23, 23, 23, 23, 23, 23, 23, 23, 22, 23, 23, 23, 72, 72, 2, 2, 70, 70, 2, 22, 22, 23, 22, 73, 22, 255, 255, 23, 2, 23, 23, 98, 98],
  efg_names: ['Tropical alpine grasslands and herbfields', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Semi-desert steppe', 'Tropical alpine grasslands and herbfields', 'Tropical alpine grasslands and herbfields', 'Tropical/Subtropical montane rainforests', 'Tropical alpine grasslands and herbfields', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical montane rainforests', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Trophic savannas', 'Tropical alpine grasslands and herbfields', 'Tropical/Subtropical dry forests and thickets', 'Intertidal forests and shrublands', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Seasonal floodplain marshes', 'Semi-desert steppe', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Permanent marshes', 'Permanent marshes', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical flooded forests and peat forests', 'Tropical flooded forests and peat forests', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Seasonal floodplain marshes', 'Trophic savannas', 'Not referable', 'Not referable', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Ephemeral salt lakes', 'Ephemeral salt lakes'],
  efg_codes: ['T6.5', 'T4.2', 'T4.2', 'T1.2', 'T4.2', 'T4.2', 'T1.2', 'T5.1', 'T6.5', 'T6.5', 'T1.3', 'T6.5', 'T1.3', 'T1.3', 'T1.2', 'T1.3', 'T1.3', 'T1.3', 'T1.3', 'T1.3', 'T1.2', 'T1.3', 'T1.2', 'T1.2', 'T1.2', 'T1.1', 'T1.1', 'T4.1', 'T6.5', 'T1.2', 'MFT1.2', 'T1.2', 'T4.2', 'TF1.4', 'T5.1', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T1.2', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T1.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.1', 'T4.2', 'T4.2', 'T4.2', 'TF1.3', 'TF1.3', 'T1.2', 'T1.2', 'TF1.1', 'TF1.1', 'T1.2', 'T4.1', 'T4.1', 'T4.2', 'T4.1', 'TF1.4', 'T4.1', 'NOTREF', 'NOTREF', 'T4.2', 'T1.2', 'T4.2', 'T4.2', 'F2.7', 'F2.7']
};

//vito_global_crop_2021
var vito_global_crop_2021 = {
  source_id: 341,
  data_id_code: 'vito_global_crop_2021',
  dataset_year: 2021,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.vito_global_crop_2021,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [100, 100, 100, 100],
  pixel_value: [46, 46, 46, 46],
  efg_names: ['Annual croplands', 'Annual croplands', 'Annual croplands', 'Annual croplands'],
  efg_codes: ['T7.1', 'T7.1', 'T7.1', 'T7.1']
};

//vito_global_lcov_2025
var vito_global_lcov_2025 = {
  source_id: 396,
  data_id_code: 'vito_global_lcov_2025',
  dataset_year: 2026,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.vito_global_lcov_2025,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [10, 100, 110, 20, 30, 40, 50, 60, 70, 80, 90],
  pixel_value: [0, 0, 0, 0, 0, 46, 0, 0, 0, 0, 0],
  efg_names: ['No data', 'No data', 'No data', 'No data', 'No data', 'Annual croplands', 'No data', 'No data', 'No data', 'No data', 'No data'],
  efg_codes: ['0', '0', '0', '0', '0', 'T7.1', '0', '0', '0', '0', '0']
};

//wag_africa_luse_2024
var wag_africa_luse_2024 = {
  source_id: 428,
  data_id_code: 'wag_africa_luse_2024',
  dataset_year: 2020,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.wag_africa_luse_2024,
  band_layer_name: [''],
  in_class_field_name: ['raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code', 'raster code'],
  in_class_value: [1, 10, 11, 12, 13, 14, 15, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [0, 48, 0, 48, 48, 48, 48, 50, 0, 0, 49, 0, 48, 48, 49],
  efg_names: ['No data', 'Plantations', 'No data', 'Plantations', 'Plantations', 'Plantations', 'Plantations', 'Derived semi-natural pastures and old fields', 'No data', 'No data', 'Urban and industrial ecosystems', 'No data', 'Plantations', 'Plantations', 'Urban and industrial ecosystems'],
  efg_codes: ['0', 'T7.3', '0', 'T7.3', 'T7.3', 'T7.3', 'T7.3', 'T7.5', '0', '0', 'T7.4', '0', 'T7.3', 'T7.3', 'T7.4']
};

//wcs_mozam_eco_2021
var wcs_mozam_eco_2021 = {
  source_id: 33,
  data_id_code: 'wcs_mozam_eco_2021',
  dataset_year: 2020,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.wcs_mozam_eco_2021,
  band_layer_name: [''],
  in_class_field_name: ['eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class', 'eco_class'],
  in_class_value: [1, 10, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 11, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 12, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 13, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 14, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 15, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 16, 160, 161, 162, 163, 17, 18, 19, 2, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 4, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 5, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 6, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 7, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 8, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 9, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99],
  pixel_value: [23, 1, 2, 26, 2, 22, 2, 16, 22, 1, 1, 3, 22, 3, 23, 2, 23, 2, 23, 23, 23, 22, 22, 22, 22, 2, 23, 23, 163, 163, 2, 22, 23, 23, 1, 22, 2, 2, 2, 22, 16, 22, 22, 22, 170, 1, 163, 70, 23, 22, 23, 170, 169, 163, 70, 26, 3, 22, 23, 22, 22, 163, 22, 1, 2, 22, 2, 3, 73, 2, 23, 92, 23, 23, 23, 1, 1, 23, 26, 23, 23, 26, 23, 23, 117, 22, 23, 23, 93, 23, 23, 23, 26, 23, 23, 2, 23, 23, 163, 2, 23, 2, 23, 22, 2, 23, 23, 26, 23, 2, 22, 2, 22, 23, 22, 23, 23, 2, 23, 22, 23, 23, 2, 2, 2, 23, 22, 2, 23, 23, 98, 26, 1, 23, 163, 2, 22, 2, 23, 23, 23, 23, 23, 2, 23, 26, 2, 23, 23, 22, 23, 23, 23, 23, 23, 2, 23, 2, 23, 2, 23, 23, 23],
  efg_names: ['Pyric tussock savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Temperate subhumid grasslands', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Seasonally dry tropical shrublands', 'Trophic savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical montane rainforests', 'Trophic savannas', 'Tropical/Subtropical montane rainforests', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Coastal shrublands and grasslands', 'Coastal shrublands and grasslands', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical lowland rainforests', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Seasonally dry tropical shrublands', 'Trophic savannas', 'Trophic savannas', 'Trophic savannas', 'Coastal saltmarshes and reedbeds', 'Tropical/Subtropical lowland rainforests', 'Coastal shrublands and grasslands', 'Tropical flooded forests and peat forests', 'Pyric tussock savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Coastal saltmarshes and reedbeds', 'Intertidal forests and shrublands', 'Coastal shrublands and grasslands', 'Tropical flooded forests and peat forests', 'Temperate subhumid grasslands', 'Tropical/Subtropical montane rainforests', 'Trophic savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Trophic savannas', 'Coastal shrublands and grasslands', 'Trophic savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical montane rainforests', 'Seasonal floodplain marshes', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Large permanent freshwater lakes', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical lowland rainforests', 'Tropical/Subtropical lowland rainforests', 'Pyric tussock savannas', 'Temperate subhumid grasslands', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Temperate subhumid grasslands', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Intermittently closed and open lakes and lagoons', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Small permanent freshwater lakes', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Temperate subhumid grasslands', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Coastal shrublands and grasslands', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Temperate subhumid grasslands', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Ephemeral salt lakes', 'Temperate subhumid grasslands', 'Tropical/Subtropical lowland rainforests', 'Pyric tussock savannas', 'Coastal shrublands and grasslands', 'Tropical/Subtropical dry forests and thickets', 'Trophic savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Temperate subhumid grasslands', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Trophic savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Tropical/Subtropical dry forests and thickets', 'Pyric tussock savannas', 'Pyric tussock savannas', 'Pyric tussock savannas'],
  efg_codes: ['T4.2', 'T1.1', 'T1.2', 'T4.5', 'T1.2', 'T4.1', 'T1.2', 'T3.1', 'T4.1', 'T1.1', 'T1.1', 'T1.3', 'T4.1', 'T1.3', 'T4.2', 'T1.2', 'T4.2', 'T1.2', 'T4.2', 'T4.2', 'T4.2', 'T4.1', 'T4.1', 'T4.1', 'T4.1', 'T1.2', 'T4.2', 'T4.2', 'MT2.1', 'MT2.1', 'T1.2', 'T4.1', 'T4.2', 'T4.2', 'T1.1', 'T4.1', 'T1.2', 'T1.2', 'T1.2', 'T4.1', 'T3.1', 'T4.1', 'T4.1', 'T4.1', 'MFT1.3', 'T1.1', 'MT2.1', 'TF1.1', 'T4.2', 'T4.1', 'T4.2', 'MFT1.3', 'MFT1.2', 'MT2.1', 'TF1.1', 'T4.5', 'T1.3', 'T4.1', 'T4.2', 'T4.1', 'T4.1', 'MT2.1', 'T4.1', 'T1.1', 'T1.2', 'T4.1', 'T1.2', 'T1.3', 'TF1.4', 'T1.2', 'T4.2', 'F2.1', 'T4.2', 'T4.2', 'T4.2', 'T1.1', 'T1.1', 'T4.2', 'T4.5', 'T4.2', 'T4.2', 'T4.5', 'T4.2', 'T4.2', 'FM1.3', 'T4.1', 'T4.2', 'T4.2', 'F2.2', 'T4.2', 'T4.2', 'T4.2', 'T4.5', 'T4.2', 'T4.2', 'T1.2', 'T4.2', 'T4.2', 'MT2.1', 'T1.2', 'T4.2', 'T1.2', 'T4.2', 'T4.1', 'T1.2', 'T4.2', 'T4.2', 'T4.5', 'T4.2', 'T1.2', 'T4.1', 'T1.2', 'T4.1', 'T4.2', 'T4.1', 'T4.2', 'T4.2', 'T1.2', 'T4.2', 'T4.1', 'T4.2', 'T4.2', 'T1.2', 'T1.2', 'T1.2', 'T4.2', 'T4.1', 'T1.2', 'T4.2', 'T4.2', 'F2.7', 'T4.5', 'T1.1', 'T4.2', 'MT2.1', 'T1.2', 'T4.1', 'T1.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T1.2', 'T4.2', 'T4.5', 'T1.2', 'T4.2', 'T4.2', 'T4.1', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T4.2', 'T1.2', 'T4.2', 'T1.2', 'T4.2', 'T1.2', 'T4.2', 'T4.2', 'T4.2']
};

//wcs_mozam_marine_2022
var wcs_mozam_marine_2022 = {
  source_id: 183,
  data_id_code: 'wcs_mozam_marine_2022',
  dataset_year: 2019,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.wcs_mozam_marine_2022,
  band_layer_name: [''],
  in_class_field_name: ['Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN', 'Ecosys_EN'],
  in_class_value: ['Delagoa Canyon', 'Delagoa Coral Reefs', 'Delagoa Estuary', 'Delagoa Lower Shelf', 'Delagoa Microalgal Mats', 'Delagoa Mid Shelf', 'Delagoa Rock', 'Delagoa Rubble', 'Delagoa Seagrass', 'Delagoa Shelf Edge', 'Delagoa Shore (300m buffer)', 'Delagoa Upper Shelf', 'East Africa Canyon', 'East Africa Coral Reefs', 'East Africa Estuary', 'East Africa Lower Shelf', 'East Africa Microalgal Mats', 'East Africa Mid Shelf', 'East Africa Rock', 'East Africa Rubble', 'East Africa Seagrass', 'East Africa Shelf Edge', 'East Africa Shore (300m buffer)', 'East Africa Upper Shelf', 'Mozambique Channel Abyss', 'Mozambique Channel Canyon', 'Mozambique Channel Coral Reefs', 'Mozambique Channel Lower Shelf', 'Mozambique Channel Lower Slope', 'Mozambique Channel Mid Shelf', 'Mozambique Channel Mid Slope', 'Mozambique Channel Seamount', 'Mozambique Channel Shelf Edge', 'Mozambique Channel Upper Shelf', 'Mozambique Channel Upper Slope', 'Sofala Bight Canyon', 'Sofala Bight Coral Reefs', 'Sofala Bight Estuary', 'Sofala Bight Lower Shelf', 'Sofala Bight Microalgal Mats', 'Sofala Bight Mid Shelf', 'Sofala Bight Rock', 'Sofala Bight Rubble', 'Sofala Bight Seagrass', 'Sofala Bight Shelf Edge', 'Sofala Bight Shore (300m buffer)', 'Sofala Bight Upper Shelf'],
  pixel_value: [255, 122, 255, 255, 255, 255, 122, 122, 120, 143, 255, 255, 255, 122, 255, 255, 255, 255, 122, 122, 120, 143, 255, 255, 145, 255, 122, 255, 143, 255, 143, 146, 143, 255, 143, 255, 122, 255, 255, 255, 255, 122, 122, 120, 143, 255, 255],
  efg_names: ['Not referable', 'Photic coral reefs', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Photic coral reefs', 'Photic coral reefs', 'Seagrass meadows', 'Continental and island slopes', 'Not referable', 'Not referable', 'Not referable', 'Photic coral reefs', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Photic coral reefs', 'Photic coral reefs', 'Seagrass meadows', 'Continental and island slopes', 'Not referable', 'Not referable', 'Abyssal plains', 'Not referable', 'Photic coral reefs', 'Not referable', 'Continental and island slopes', 'Not referable', 'Continental and island slopes', 'Seamounts, ridges and plateaus', 'Continental and island slopes', 'Not referable', 'Continental and island slopes', 'Not referable', 'Photic coral reefs', 'Not referable', 'Not referable', 'Not referable', 'Not referable', 'Photic coral reefs', 'Photic coral reefs', 'Seagrass meadows', 'Continental and island slopes', 'Not referable', 'Not referable'],
  efg_codes: ['NOTREF', 'M1.3', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'M1.3', 'M1.3', 'M1.1', 'M3.1', 'NOTREF', 'NOTREF', 'NOTREF', 'M1.3', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'M1.3', 'M1.3', 'M1.1', 'M3.1', 'NOTREF', 'NOTREF', 'M3.3', 'NOTREF', 'M1.3', 'NOTREF', 'M3.1', 'NOTREF', 'M3.1', 'M3.4', 'M3.1', 'NOTREF', 'M3.1', 'NOTREF', 'M1.3', 'NOTREF', 'NOTREF', 'NOTREF', 'NOTREF', 'M1.3', 'M1.3', 'M1.1', 'M3.1', 'NOTREF', 'NOTREF']
};

//wrig_global_lcov_2022
var wrig_global_lcov_2022 = {
  source_id: 169,
  data_id_code: 'wrig_global_lcov_2022',
  dataset_year: 2026,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.wrig_global_lcov_2022,
  band_layer_name: [''],
  in_class_field_name: ['raster code'],
  in_class_value: [6],
  pixel_value: [49],
  efg_names: ['Urban and industrial ecosystems'],
  efg_codes: ['T7.4']
};

//wuhan_tibet_lcov_2024
var wuhan_tibet_lcov_2024 = {
  source_id: 285,
  data_id_code: 'wuhan_tibet_lcov_2024',
  dataset_year: 2022,
  vector_raster: 'Raster',
  ee_asset_id: repository.data_catalogue.wuhan_tibet_lcov_2024,
  band_layer_name: [''],
  in_class_field_name: ['Bare land', 'Alpine scree', 'Deciduous shrubland', 'Water body', 'Wetland', 'Cultivated vegetation', 'Permanent ice and snow', 'Alpine grassland', 'Alpine meadow', 'Evergreen needle-leaved forest', 'Deciduous needle-leaved forest', 'Evergreen broadleaved forest', 'Deciduous broadleaved forest', 'Mixed forest', 'Evergreen shrubland'],
  in_class_value: [0, 1, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, 7, 8, 9],
  pixel_value: [39, 41, 41, 95, 73, 255, 38, 41, 41, 7, 7, 10, 8, 255, 41],
  efg_names: ['Polar/alpine cliffs, screes, outcrops and lava flows', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Freeze-thaw freshwater lakes', 'Seasonal floodplain marshes', 'Not referable', 'Ice sheets, glaciers and perennial snowfields', 'Temperate alpine grasslands and shrublands', 'Temperate alpine grasslands and shrublands', 'Boreal and temperate high montane forests and woodlands', 'Boreal and temperate high montane forests and woodlands', 'Warm temperate laurophyll forests', 'Deciduous temperate forests', 'Not referable', 'Temperate alpine grasslands and shrublands'],
  efg_codes: ['T6.2', 'T6.4', 'T6.4', 'F2.4', 'TF1.4', 'NOTREF', 'T6.1', 'T6.4', 'T6.4', 'T2.1', 'T2.1', 'T2.4', 'T2.2', 'NOTREF', 'T6.4']
};

//wwf_global_dam_2024
var wwf_global_dam_2024 = {
  source_id: 330,
  data_id_code: 'wwf_global_dam_2024',
  dataset_year: 2020,
  vector_raster: 'Vector',
  ee_asset_id: repository.data_catalogue.wwf_global_dam_2024,
  band_layer_name: [''],
  in_class_field_name: ['DAM_TYPE', 'DAM_TYPE', 'DAM_TYPE', 'DAM_TYPE'],
  in_class_value: ['Dam', 'Lake Control Dam', 'Lock', 'Low Permeable Dam'],
  pixel_value: [107, 255, 107, 255],
  efg_names: ['Large reservoirs', 'Not referable', 'Large reservoirs', 'Not referable'],
  efg_codes: ['F3.1', 'NOTREF', 'F3.1', 'NOTREF']
};
