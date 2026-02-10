// Country Data with accurate phone number formats based on research
const countries = [
    { 
        code: 'KE', 
        name: 'Kenya', 
        flag: '🇰🇪', 
        region: 'popular', 
        popular: true,
        format: '+254 7XX XXX XXX',
        generate: () => {
            const prefixes = ['701', '702', '703', '704', '705', '706', '707', '708', '709', '710', '711', '712', '713', '714', '715', '716', '717', '718', '719', '720', '721', '722', '723', '724', '725', '726', '727', '728', '729', '730', '731', '732', '733', '734', '735', '736', '737', '738', '739', '740', '741', '742', '743', '744', '745', '746', '747', '748', '749', '750', '751', '752', '753', '754', '755', '756', '757', '758', '759', '760', '761', '762', '763', '764', '765', '766', '767', '768', '769', '770', '771', '772', '773', '774', '775', '776', '777', '778', '779', '780', '781', '782', '783', '784', '785', '786', '787', '788', '789', '790', '791', '792', '793', '794', '795', '796', '797', '798', '799'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 9000000) + 1000000;
            return `+254 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)}`;
        }
    },
    { 
        code: 'TZ', 
        name: 'Tanzania', 
        flag: '🇹🇿', 
        region: 'popular', 
        popular: true,
        format: '+255 6XX XXX XXX',
        generate: () => {
            const prefixes = ['61', '62', '63', '65', '67', '68', '69', '71', '72', '73', '74', '75', '76', '77', '78', '79'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+255 ${prefix}${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 7)}`;
        }
    },
    { 
        code: 'UG', 
        name: 'Uganda', 
        flag: '🇺🇬', 
        region: 'popular', 
        popular: true,
        format: '+256 7XX XXX XXX',
        generate: () => {
            const prefixes = ['70', '71', '72', '73', '74', '75', '76', '77', '78', '79'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+256 ${prefix}${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 7)}`;
        }
    },
    { 
        code: 'RW', 
        name: 'Rwanda', 
        flag: '🇷🇼', 
        region: 'africa', 
        popular: true,
        format: '+250 7XX XXX XXX',
        generate: () => {
            const prefixes = ['72', '73', '78', '79'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+250 ${prefix}${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 7)}`;
        }
    },
    { 
        code: 'NG', 
        name: 'Nigeria', 
        flag: '🇳🇬', 
        region: 'popular', 
        popular: true,
        format: '+234 803 XXX XXXX',
        generate: () => {
            const prefixes = ['803', '805', '807', '809', '810', '811', '812', '813', '814', '815', '816', '817', '818', '819', '903', '905', '906', '907', '908', '909', '910', '911', '912', '913', '914', '915', '916', '917', '918', '919'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+234 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'GH', 
        name: 'Ghana', 
        flag: '🇬🇭', 
        region: 'popular', 
        popular: true,
        format: '+233 20 XXX XXXX',
        generate: () => {
            const prefixes = ['20', '23', '24', '25', '26', '27', '28', '50', '54', '55', '56', '57', '58', '59'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+233 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'ZA', 
        name: 'South Africa', 
        flag: '🇿🇦', 
        region: 'popular', 
        popular: true,
        format: '+27 71 XXX XXXX',
        generate: () => {
            const prefixes = ['60', '61', '62', '63', '64', '71', '72', '73', '74', '79', '81', '82', '83', '84'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+27 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'US', 
        name: 'United States', 
        flag: '🇺🇸', 
        region: 'popular', 
        popular: true,
        format: '+1 (XXX) XXX-XXXX',
        generate: () => {
            const areaCodes = ['201', '202', '203', '205', '206', '207', '208', '209', '210', '212', '213', '214', '215', '216', '217', '218', '219', '220', '224', '225', '228', '229', '231', '234', '239', '240', '248', '251', '252', '253', '254', '256', '260', '262', '267', '269', '270', '272', '274', '276', '281', '283', '301', '302', '303', '304', '305', '307', '308', '309', '310', '312', '313', '314', '315', '316', '317', '318', '319', '320', '321', '323', '325', '330', '331', '334', '336', '337', '339', '346', '347', '351', '352', '360', '361', '364', '380', '385', '386', '401', '402', '404', '405', '406', '407', '408', '409', '410', '412', '413', '414', '415', '417', '419', '423', '424', '425', '430', '432', '434', '435', '440', '442', '443', '445', '458', '469', '470', '475', '478', '479', '480', '484', '501', '502', '503', '504', '505', '507', '508', '509', '510', '512', '513', '515', '516', '517', '518', '520', '530', '531', '534', '539', '540', '541', '551', '559', '561', '562', '563', '564', '567', '570', '571', '572', '573', '574', '575', '580', '582', '585', '586', '601', '602', '603', '605', '606', '607', '608', '609', '610', '612', '614', '615', '616', '617', '618', '619', '620', '623', '626', '628', '629', '630', '631', '636', '641', '646', '650', '651', '657', '660', '661', '662', '667', '669', '678', '681', '682', '701', '702', '703', '704', '706', '707', '708', '712', '713', '714', '715', '716', '717', '718', '719', '720', '724', '725', '727', '730', '731', '732', '734', '737', '740', '747', '754', '757', '760', '762', '763', '765', '769', '770', '772', '773', '774', '775', '779', '781', '785', '786', '801', '802', '803', '804', '805', '806', '808', '810', '812', '813', '814', '815', '816', '817', '818', '828', '830', '831', '832', '843', '845', '847', '848', '850', '856', '857', '858', '859', '860', '862', '863', '864', '865', '870', '872', '878', '901', '903', '904', '906', '907', '908', '909', '910', '912', '913', '914', '915', '916', '917', '918', '919', '920', '925', '928', '931', '936', '937', '940', '941', '947', '949', '951', '952', '954', '956', '959', '970', '971', '972', '973', '975', '978', '979', '980', '984', '985', '989'];
            const areaCode = areaCodes[Math.floor(Math.random() * areaCodes.length)];
            const centralOffice = Math.floor(Math.random() * 900) + 100;
            const lineNumber = Math.floor(Math.random() * 9000) + 1000;
            return `+1 (${areaCode}) ${centralOffice}-${lineNumber}`;
        }
    },
    { 
        code: 'GB', 
        name: 'United Kingdom', 
        flag: '🇬🇧', 
        region: 'popular', 
        popular: true,
        format: '+44 7XXX XXXXXX',
        generate: () => {
            const prefixes = ['71', '73', '74', '75', '76', '77', '78', '79'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+44 ${prefix}${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'CA', 
        name: 'Canada', 
        flag: '🇨🇦', 
        region: 'popular', 
        popular: true,
        format: '+1 (XXX) XXX-XXXX',
        generate: () => {
            const areaCodes = ['204', '226', '236', '249', '250', '289', '306', '343', '365', '403', '416', '418', '431', '437', '438', '450', '506', '514', '519', '579', '581', '587', '604', '613', '639', '647', '705', '709', '778', '780', '807', '819', '867', '873', '902', '905'];
            const areaCode = areaCodes[Math.floor(Math.random() * areaCodes.length)];
            const centralOffice = Math.floor(Math.random() * 900) + 100;
            const lineNumber = Math.floor(Math.random() * 9000) + 1000;
            return `+1 (${areaCode}) ${centralOffice}-${lineNumber}`;
        }
    },
    { 
        code: 'AU', 
        name: 'Australia', 
        flag: '🇦🇺', 
        region: 'popular', 
        popular: true,
        format: '+61 4XX XXX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+61 4${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'IN', 
        name: 'India', 
        flag: '🇮🇳', 
        region: 'popular', 
        popular: true,
        format: '+91 9XXXX XXXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 9000000000) + 1000000000;
            return `+91 ${num.toString().slice(0, 5)} ${num.toString().slice(5, 10)}`;
        }
    },
    { 
        code: 'PK', 
        name: 'Pakistan', 
        flag: '🇵🇰', 
        region: 'popular', 
        popular: true,
        format: '+92 3XX XXXXXXX',
        generate: () => {
            const prefixes = ['300', '301', '302', '303', '304', '305', '306', '307', '308', '309', '310', '311', '312', '313', '314', '315', '316', '317', '318', '319', '320', '321', '322', '323', '324', '325', '326', '327', '328', '329', '330', '331', '332', '333', '334', '335', '336', '337', '338', '339', '340', '341', '342', '343', '344', '345', '346', '347', '348', '349', '350', '351', '352', '353', '354', '355', '356', '357', '358', '359'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 9000000) + 1000000;
            return `+92 ${prefix} ${num.toString().slice(0, 4)}${num.toString().slice(4, 7)}`;
        }
    },
    { 
        code: 'BD', 
        name: 'Bangladesh', 
        flag: '🇧🇩', 
        region: 'asia', 
        popular: true,
        format: '+880 1XXX XXXXXX',
        generate: () => {
            const prefixes = ['13', '14', '15', '16', '17', '18', '19'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+880 ${prefix}${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'PH', 
        name: 'Philippines', 
        flag: '🇵🇭', 
        region: 'asia', 
        popular: true,
        format: '+63 9XX XXX XXXX',
        generate: () => {
            const prefixes = ['905', '906', '907', '908', '909', '910', '912', '915', '916', '917', '918', '919', '920', '921', '922', '923', '925', '926', '927', '928', '929', '930', '932', '933', '935', '936', '937', '938', '939', '942', '943', '947', '949', '973', '974', '975', '977', '978', '979', '980', '981', '989', '996', '997', '998', '999'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 9000000) + 1000000;
            return `+63 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'ID', 
        name: 'Indonesia', 
        flag: '🇮🇩', 
        region: 'asia', 
        popular: true,
        format: '+62 8XX XXXX XXXX',
        generate: () => {
            const prefixes = ['811', '812', '813', '814', '815', '816', '817', '818', '819', '821', '822', '823', '825', '827', '828', '831', '832', '833', '838', '851', '852', '853', '855', '856', '857', '858', '859', '877', '878', '879', '881', '882', '883', '887', '888', '889', '895', '896', '897', '898', '899'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+62 ${prefix} ${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'MY', 
        name: 'Malaysia', 
        flag: '🇲🇾', 
        region: 'asia', 
        popular: true,
        format: '+60 1X XXX XXXX',
        generate: () => {
            const prefixes = ['10', '11', '12', '13', '14', '16', '17', '18', '19'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+60 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'SG', 
        name: 'Singapore', 
        flag: '🇸🇬', 
        region: 'asia', 
        popular: true,
        format: '+65 XXXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+65 ${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'DE', 
        name: 'Germany', 
        flag: '🇩🇪', 
        region: 'europe', 
        popular: true,
        format: '+49 15XX XXXXXXX',
        generate: () => {
            const prefixes = ['151', '152', '153', '155', '156', '157', '158', '159', '160', '161', '162', '163', '164', '165', '166', '167', '168', '169', '170', '171', '172', '173', '174', '175', '176', '177', '178', '179'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+49 ${prefix} ${num.toString().slice(0, 4)}${num.toString().slice(4, 7)}${num.toString().slice(7, 8)}`;
        }
    },
    { 
        code: 'FR', 
        name: 'France', 
        flag: '🇫🇷', 
        region: 'europe', 
        popular: true,
        format: '+33 6 XX XX XX XX',
        generate: () => {
            const prefixes = ['6', '7'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+33 ${prefix} ${num.toString().slice(0, 2)} ${num.toString().slice(2, 4)} ${num.toString().slice(4, 6)} ${num.toString().slice(6, 8)}`;
        }
    },
    { 
        code: 'IT', 
        name: 'Italy', 
        flag: '🇮🇹', 
        region: 'europe', 
        popular: true,
        format: '+39 3XX XXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 9000000000) + 1000000000;
            return `+39 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)} ${num.toString().slice(6, 10)}`;
        }
    },
    { 
        code: 'ES', 
        name: 'Spain', 
        flag: '🇪🇸', 
        region: 'europe', 
        popular: true,
        format: '+34 6XX XXX XXX',
        generate: () => {
            const prefixes = ['60', '61', '62', '63', '64', '65', '66', '67', '68', '69', '71', '72', '73', '74', '75', '76', '77', '78', '79'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+34 ${prefix} ${num.toString().slice(0, 2)} ${num.toString().slice(2, 4, 6)}`;
        }
    },
    { 
        code: 'NL', 
        name: 'Netherlands', 
        flag: '🇳🇱', 
        region: 'europe', 
        popular: true,
        format: '+31 6 XXXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+31 6 ${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'SE', 
        name: 'Sweden', 
        flag: '🇸🇪', 
        region: 'europe', 
        popular: true,
        format: '+46 70 XXX XXXX',
        generate: () => {
            const prefixes = ['70', '72', '73', '76', '79'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 9000000) + 1000000;
            return `+46 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'PL', 
        name: 'Poland', 
        flag: '🇵🇱', 
        region: 'europe', 
        popular: true,
        format: '+48 5XX XXX XXX',
        generate: () => {
            const prefixes = ['50', '51', '53', '57', '60', '66', '69', '72', '73', '78', '79', '88'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+48 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)}`;
        }
    },
    { 
        code: 'BR', 
        name: 'Brazil', 
        flag: '🇧🇷', 
        region: 'americas', 
        popular: true,
        format: '+55 (XX) 9XXXX XXXX',
        generate: () => {
            const ddds = ['11', '12', '13', '14', '15', '16', '17', '18', '19', '21', '22', '24', '27', '28', '31', '32', '33', '34', '35', '37', '38', '41', '42', '43', '44', '45', '46', '47', '48', '49', '51', '53', '54', '55', '61', '62', '63', '64', '65', '66', '67', '68', '69', '71', '73', '74', '75', '77', '79', '81', '82', '83', '84', '85', '86', '87', '88', '89', '91', '92', '93', '94', '95', '96', '97', '98', '99'];
            const ddd = ddds[Math.floor(Math.random() * ddds.length)];
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+55 (${ddd}) 9${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'MX', 
        name: 'Mexico', 
        flag: '🇲🇽', 
        region: 'americas', 
        popular: true,
        format: '+52 1 XXX XXX XXXX',
        generate: () => {
            const areaCodes = ['55', '81', '33', '656', '614', '999', '442', '222', '444', '686', '646', '664', '871', '229', '449', '624', '998', '871', '833', '961'];
            const areaCode = areaCodes[Math.floor(Math.random() * areaCodes.length)];
            const num = Math.floor(Math.random() * 9000000) + 1000000;
            return `+52 1 ${areaCode} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'AR', 
        name: 'Argentina', 
        flag: '🇦🇷', 
        region: 'americas', 
        popular: true,
        format: '+54 9 11 XXXX XXXX',
        generate: () => {
            const areaCodes = ['11', '221', '351', '341', '387', '381', '299', '362', '370', '376', '379', '387'];
            const areaCode = areaCodes[Math.floor(Math.random() * areaCodes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+54 9 ${areaCode} ${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'CO', 
        name: 'Colombia', 
        flag: '🇨🇴', 
        region: 'americas', 
        popular: true,
        format: '+57 3XX XXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 9000000000) + 1000000000;
            return `+57 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)} ${num.toString().slice(6, 10)}`;
        }
    },
    { 
        code: 'CL', 
        name: 'Chile', 
        flag: '🇨🇱', 
        region: 'americas', 
        popular: true,
        format: '+56 9 XXXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+56 9 ${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'PE', 
        name: 'Peru', 
        flag: '🇵🇪', 
        region: 'americas', 
        popular: true,
        format: '+51 9XX XXX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+51 9${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'ZW', 
        name: 'Zimbabwe', 
        flag: '🇿🇼', 
        region: 'africa', 
        popular: false,
        format: '+263 7X XXX XXXX',
        generate: () => {
            const prefixes = ['71', '73', '77', '78'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+263 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'ZM', 
        name: 'Zambia', 
        flag: '🇿🇲', 
        region: 'africa', 
        popular: false,
        format: '+260 97 XXXXXXX',
        generate: () => {
            const prefixes = ['95', '96', '97', '98', '99'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 9000000) + 1000000;
            return `+260 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'MW', 
        name: 'Malawi', 
        flag: '🇲🇼', 
        region: 'africa', 
        popular: false,
        format: '+265 88 XXX XXXX',
        generate: () => {
            const prefixes = ['88', '99'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+265 ${prefix} ${num.toString().slice(0, 2)} ${num.toString().slice(2, 6)}`;
        }
    },
    { 
        code: 'MZ', 
        name: 'Mozambique', 
        flag: '🇲🇿', 
        region: 'africa', 
        popular: false,
        format: '+258 8X XXX XXXX',
        generate: () => {
            const prefixes = ['82', '83', '84', '85', '86', '87'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+258 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'NA', 
        name: 'Namibia', 
        flag: '🇳🇦', 
        region: 'africa', 
        popular: false,
        format: '+264 81 XXX XXXX',
        generate: () => {
            const prefixes = ['81', '82', '85'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+264 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'BW', 
        name: 'Botswana', 
        flag: '🇧🇼', 
        region: 'africa', 
        popular: false,
        format: '+267 7X XXX XXX',
        generate: () => {
            const prefixes = ['71', '72', '73', '74', '75', '76', '77'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 9000000) + 1000000;
            return `+267 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)}`;
        }
    },
    { 
        code: 'ET', 
        name: 'Ethiopia', 
        flag: '🇪🇹', 
        region: 'africa', 
        popular: false,
        format: '+251 9X XXX XXXX',
        generate: () => {
            const prefixes = ['91', '92', '93', '94', '95', '96', '97', '98', '99'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+251 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'SN', 
        name: 'Senegal', 
        flag: '🇸🇳', 
        region: 'africa', 
        popular: false,
        format: '+221 7X XXX XX XX',
        generate: () => {
            const prefixes = ['70', '76', '77', '78'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+221 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 5)} ${num.toString().slice(5, 7)}`;
        }
    },
    { 
        code: 'CI', 
        name: 'Ivory Coast', 
        flag: '🇨🇮', 
        region: 'africa', 
        popular: false,
        format: '+225 07 XX XX XX XX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+225 07 ${num.toString().slice(0, 2)} ${num.toString().slice(2, 4)} ${num.toString().slice(4, 6)} ${num.toString().slice(6, 8)}`;
        }
    },
    { 
        code: 'CM', 
        name: 'Cameroon', 
        flag: '🇨🇲', 
        region: 'africa', 
        popular: false,
        format: '+237 6XX XX XX XX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+237 6${num.toString().slice(0, 2)} ${num.toString().slice(2, 4)} ${num.toString().slice(4, 6)} ${num.toString().slice(6, 8)}`;
        }
    },
    { 
        code: 'AO', 
        name: 'Angola', 
        flag: '🇦🇴', 
        region: 'africa', 
        popular: false,
        format: '+244 9XX XXX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+244 9${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'DZ', 
        name: 'Algeria', 
        flag: '🇩🇿', 
        region: 'africa', 
        popular: false,
        format: '+213 5XX XXX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+213 5${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'MA', 
        name: 'Morocco', 
        flag: '🇲🇦', 
        region: 'africa', 
        popular: false,
        format: '+212 6XX XXX XXX',
        generate: () => {
            const prefixes = ['61', '62', '63', '64', '65', '66', '67', '68', '69'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+212 ${prefix} ${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 7)}`;
        }
    },
    { 
        code: 'EG', 
        name: 'Egypt', 
        flag: '🇪🇬', 
        region: 'africa', 
        popular: true,
        format: '+20 1XX XXX XXXX',
        generate: () => {
            const prefixes = ['10', '11', '12', '15'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+20 ${prefix}${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 9)}`;
        }
    },
    { 
        code: 'TR', 
        name: 'Turkey', 
        flag: '🇹🇷', 
        region: 'europe', 
        popular: true,
        format: '+90 5XX XXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 9000000000) + 1000000000;
            return `+90 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)} ${num.toString().slice(6, 10)}`;
        }
    },
    { 
        code: 'SA', 
        name: 'Saudi Arabia', 
        flag: '🇸🇦', 
        region: 'asia', 
        popular: true,
        format: '+966 5X XXX XXXX',
        generate: () => {
            const prefixes = ['50', '53', '54', '55', '56', '57', '58', '59'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+966 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'AE', 
        name: 'UAE', 
        flag: '🇦🇪', 
        region: 'asia', 
        popular: true,
        format: '+971 5X XXX XXXX',
        generate: () => {
            const prefixes = ['50', '52', '54', '55', '56', '58'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+971 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'IL', 
        name: 'Israel', 
        flag: '🇮🇱', 
        region: 'asia', 
        popular: true,
        format: '+972 5X XXX XXXX',
        generate: () => {
            const prefixes = ['50', '52', '53', '54', '55', '58'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+972 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'CN', 
        name: 'China', 
        flag: '🇨🇳', 
        region: 'asia', 
        popular: true,
        format: '+86 1XX XXXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000000) + 10000000000;
            return `+86 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)} ${num.toString().slice(7, 11)}`;
        }
    },
    { 
        code: 'JP', 
        name: 'Japan', 
        flag: '🇯🇵', 
        region: 'asia', 
        popular: true,
        format: '+81 70 XXXX XXXX',
        generate: () => {
            const prefixes = ['70', '80', '90'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+81 ${prefix} ${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'KR', 
        name: 'South Korea', 
        flag: '🇰🇷', 
        region: 'asia', 
        popular: true,
        format: '+82 10 XXXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+82 10 ${num.toString().slice(0, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'TH', 
        name: 'Thailand', 
        flag: '🇹🇭', 
        region: 'asia', 
        popular: true,
        format: '+66 8X XXX XXXX',
        generate: () => {
            const prefixes = ['80', '81', '82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+66 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'VN', 
        name: 'Vietnam', 
        flag: '🇻🇳', 
        region: 'asia', 
        popular: true,
        format: '+84 9X XXX XXXX',
        generate: () => {
            const prefixes = ['91', '94', '96', '97', '98', '99', '32', '33', '34', '35', '36', '37', '38', '39', '52', '56', '58', '59', '70', '76', '77', '78', '79', '81', '82', '83', '84', '85', '86', '87', '88', '89'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+84 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'RU', 
        name: 'Russia', 
        flag: '🇷🇺', 
        region: 'europe', 
        popular: true,
        format: '+7 9XX XXX XX XX',
        generate: () => {
            const num = Math.floor(Math.random() * 9000000000) + 1000000000;
            return `+7 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)} ${num.toString().slice(6, 8)} ${num.toString().slice(8, 10)}`;
        }
    },
    { 
        code: 'UA', 
        name: 'Ukraine', 
        flag: '🇺🇦', 
        region: 'europe', 
        popular: true,
        format: '+380 50 XXX XXXX',
        generate: () => {
            const prefixes = ['50', '63', '66', '67', '68', '73', '91', '92', '93', '94', '95', '96', '97', '98', '99'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+380 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'RO', 
        name: 'Romania', 
        flag: '🇷🇴', 
        region: 'europe', 
        popular: true,
        format: '+40 7XX XXX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+40 7${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'CZ', 
        name: 'Czech Republic', 
        flag: '🇨🇿', 
        region: 'europe', 
        popular: true,
        format: '+420 7XX XXX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+420 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 6)} ${num.toString().slice(6, 9)}`;
        }
    },
    { 
        code: 'HU', 
        name: 'Hungary', 
        flag: '🇭🇺', 
        region: 'europe', 
        popular: true,
        format: '+36 20 XXX XXXX',
        generate: () => {
            const prefixes = ['20', '30', '31', '70'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+36 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'AT', 
        name: 'Austria', 
        flag: '🇦🇹', 
        region: 'europe', 
        popular: true,
        format: '+43 6XX XXXXXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 9000000000) + 1000000000;
            return `+43 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 10)}`;
        }
    },
    { 
        code: 'CH', 
        name: 'Switzerland', 
        flag: '🇨🇭', 
        region: 'europe', 
        popular: true,
        format: '+41 7X XXX XX XX',
        generate: () => {
            const prefixes = ['74', '75', '76', '77', '78', '79'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+41 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 5)} ${num.toString().slice(5, 7)}`;
        }
    },
    { 
        code: 'BE', 
        name: 'Belgium', 
        flag: '🇧🇪', 
        region: 'europe', 
        popular: true,
        format: '+32 4XX XX XX XX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+32 4${num.toString().slice(0, 2)} ${num.toString().slice(2, 4)} ${num.toString().slice(4, 6)} ${num.toString().slice(6, 8)}`;
        }
    },
    { 
        code: 'PT', 
        name: 'Portugal', 
        flag: '🇵🇹', 
        region: 'europe', 
        popular: true,
        format: '+351 9XX XXX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 900000000) + 100000000;
            return `+351 9${num.toString().slice(0, 2)} ${num.toString().slice(2, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'GR', 
        name: 'Greece', 
        flag: '🇬🇷', 
        region: 'europe', 
        popular: true,
        format: '+30 69X XXX XXXX',
        generate: () => {
            const num = Math.floor(Math.random() * 9000000000) + 1000000000;
            return `+30 69${num.toString().slice(0, 1)} ${num.toString().slice(1, 4)} ${num.toString().slice(4, 8)}`;
        }
    },
    { 
        code: 'DK', 
        name: 'Denmark', 
        flag: '🇩🇰', 
        region: 'europe', 
        popular: true,
        format: '+45 2X XX XX XX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+45 ${num.toString().slice(0, 2)} ${num.toString().slice(2, 4)} ${num.toString().slice(4, 6)} ${num.toString().slice(6, 8)}`;
        }
    },
    { 
        code: 'FI', 
        name: 'Finland', 
        flag: '🇫🇮', 
        region: 'europe', 
        popular: true,
        format: '+358 4X XXX XXXX',
        generate: () => {
            const prefixes = ['40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+358 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'NO', 
        name: 'Norway', 
        flag: '🇳🇴', 
        region: 'europe', 
        popular: true,
        format: '+47 9XX XX XXX',
        generate: () => {
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+47 ${num.toString().slice(0, 3)} ${num.toString().slice(3, 5)} ${num.toString().slice(5, 8)}`;
        }
    },
    { 
        code: 'IE', 
        name: 'Ireland', 
        flag: '🇮🇪', 
        region: 'europe', 
        popular: true,
        format: '+353 8X XXX XXXX',
        generate: () => {
            const prefixes = ['83', '85', '86', '87', '89'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+353 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    },
    { 
        code: 'NZ', 
        name: 'New Zealand', 
        flag: '🇳🇿', 
        region: 'oceania', 
        popular: true,
        format: '+64 2X XXX XXXX',
        generate: () => {
            const prefixes = ['20', '21', '22', '27', '28', '29'];
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const num = Math.floor(Math.random() * 90000000) + 10000000;
            return `+64 ${prefix} ${num.toString().slice(0, 3)} ${num.toString().slice(3, 7)}`;
        }
    }
];

let selectedCountry = null;
let currentPage = 1;
let currentNumbers = [];
const numbersPerPage = 20;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCountries(countries);
});

function renderCountries(countriesToRender) {
    const grid = document.getElementById('countriesGrid');
    grid.innerHTML = countriesToRender.map(country => `
        <button onclick="selectCountry('${country.code}')" 
                class="country-btn glass rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/10 transition group relative overflow-hidden"
                id="btn-${country.code}">
            ${country.popular ? '<div class="absolute top-0 right-0 bg-accent text-black text-xs font-bold px-2 py-1 rounded-bl-lg">HOT</div>' : ''}
            <span class="text-4xl group-hover:scale-110 transition-transform">${country.flag}</span>
            <span class="font-medium text-sm text-center leading-tight">${country.name}</span>
            <span class="text-xs text-gray-500 font-mono">${country.format}</span>
            <span class="text-xs text-accent font-bold mt-1">$1.00</span>
        </button>
    `).join('');
}

function filterCountries(searchTerm) {
    const filtered = countries.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.code.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderCountries(filtered);
}

function filterByRegion(region) {
    document.querySelectorAll('.region-btn').forEach(btn => {
        if(btn.dataset.region === region) {
            btn.classList.add('bg-white/20');
        } else {
            btn.classList.remove('bg-white/20');
        }
    });

    if(region === 'all') {
        renderCountries(countries);
    } else if(region === 'popular') {
        const filtered = countries.filter(c => c.popular);
        renderCountries(filtered);
    } else {
        const filtered = countries.filter(c => c.region === region);
        renderCountries(filtered);
    }
}

function selectCountry(code) {
    document.querySelectorAll('.country-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(`btn-${code}`).classList.add('active');
    
    selectedCountry = countries.find(c => c.code === code);
    
    document.getElementById('selectedCountryDisplay').classList.remove('hidden');
    document.getElementById('selectedFlag').textContent = selectedCountry.flag;
    document.getElementById('selectedCountryName').textContent = selectedCountry.name;
    
    generateNumbers();
    
    document.getElementById('selectedCountryDisplay').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function generateNumbers() {
    currentNumbers = [];
    for(let i = 0; i < 100; i++) {
        const number = selectedCountry.generate();
        currentNumbers.push({
            id: i,
            number: number,
            status: Math.random() > 0.15 ? 'available' : 'sold'
        });
    }
    currentPage = 1;
    renderNumbers();
}

function renderNumbers() {
    const grid = document.getElementById('numbersGrid');
    const start = (currentPage - 1) * numbersPerPage;
    const end = start + numbersPerPage;
    const pageNumbers = currentNumbers.slice(start, end);
    
    grid.innerHTML = pageNumbers.map(num => `
        <div class="number-card glass rounded-2xl p-5 border border-white/10 ${num.status === 'sold' ? 'opacity-50' : ''} relative overflow-hidden group">
            ${num.status === 'available' ? '<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>' : ''}
            
            <div class="flex justify-between items-start mb-3">
                <div class="flex items-center gap-2">
                    <span class="text-2xl">${selectedCountry.flag}</span>
                </div>
                <span class="text-xs px-2 py-1 rounded-full font-bold ${num.status === 'available' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}">
                    ${num.status === 'available' ? '● Available' : 'Sold Out'}
                </span>
            </div>
            
            <div class="font-mono text-lg font-bold mb-4 tracking-wider text-white group-hover:text-primary transition-colors number-mono">${num.number}</div>
            
            <div class="flex items-center gap-2 mb-4 flex-wrap">
                <span class="text-xs px-2 py-1 rounded bg-white/5 text-gray-400"><i class="fab fa-whatsapp mr-1"></i>WA</span>
                <span class="text-xs px-2 py-1 rounded bg-white/5 text-gray-400"><i class="fab fa-facebook mr-1"></i>FB</span>
                <span class="text-xs px-2 py-1 rounded bg-white/5 text-gray-400"><i class="fab fa-instagram mr-1"></i>IG</span>
                <span class="text-xs px-2 py-1 rounded bg-white/5 text-gray-400">+</span>
            </div>
            
            <div class="flex justify-between items-center pt-3 border-t border-white/10">
                <div class="flex flex-col">
                    <span class="text-2xl font-bold text-accent">$1.00</span>
                    <span class="text-xs text-gray-500">Lifetime</span>
                </div>
                <button onclick="openPurchaseModal('${num.number}')" 
                        class="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 transition text-sm font-bold ${num.status === 'sold' ? 'opacity-50 cursor-not-allowed' : ''}"
                        ${num.status === 'sold' ? 'disabled' : ''}>
                    ${num.status === 'available' ? 'Buy Now' : 'Unavailable'}
                </button>
            </div>
        </div>
    `).join('');
    
    const totalPages = Math.ceil(currentNumbers.length / numbersPerPage);
    document.getElementById('pageIndicator').textContent = `Page ${currentPage} of ${totalPages}`;
    document.getElementById('availableCount').textContent = currentNumbers.filter(n => n.status === 'available').length;
    
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages;
}

function changePage(direction) {
    const totalPages = Math.ceil(currentNumbers.length / numbersPerPage);
    const newPage = currentPage + direction;
    if(newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        renderNumbers();
        document.getElementById('numbersGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function openPurchaseModal(number) {
    document.getElementById('modalFlag').textContent = selectedCountry.flag;
    document.getElementById('modalCountry').textContent = selectedCountry.name;
    document.getElementById('modalNumber').textContent = number;
    // Reset form when opening modal
    document.getElementById('activationForm').reset();
    // Store the current number for later use
    window.currentPurchaseNumber = number;
    document.getElementById('purchaseModal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('purchaseModal').classList.add('hidden');
}

function toggleFaq(element) {
    const answer = element.querySelector('p');
    const icon = element.querySelector('.fa-chevron-down');
    
    if(answer.classList.contains('hidden')) {
        answer.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
    } else {
        answer.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
    }
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

function scrollToCountries() {
    document.getElementById('countries').scrollIntoView({ behavior: 'smooth' });
}

// Scroll to testimonials section
function scrollToTestimonials() {
    document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' });
}

// Form validation and submission
function proceedToCheckout() {
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();

    // Validation
    if (!fullName) {
        alert('Please enter your full name');
        return;
    }
    
    if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (!phoneNumber) {
        alert('Please enter your phone number with country code');
        return;
    }

    // Validate phone number format (should start with + and contain only digits and +)
    if (!/^\+\d{1,3}\d{6,}$/.test(phoneNumber.replace(/\s/g, ''))) {
        alert('Please enter a valid phone number with country code (e.g., +254712345678)');
        return;
    }

    // Store user data in localStorage for reference
    const userData = {
        fullName,
        email,
        phoneNumber,
        country: selectedCountry.name,
        countryCode: selectedCountry.code,
        purchasedNumber: window.currentPurchaseNumber,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('pendingPurchaseData', JSON.stringify(userData));
    
    // Show success message before redirecting
    alert(`Thank you, ${fullName}! You'll receive activation details and verification guides at ${email} after payment is processed.`);
    
    // Redirect to Pesapal checkout
    window.open('https://store.pesapal.com/globalventures', '_blank');
    
    // Close modal
    closeModal();
}

// Email validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Horizontal scroll for comments
function scrollComments(direction) {
    const container = document.getElementById('commentsContainer');
    const scrollAmount = 400; // Scroll by one card width + gap
    
    if (direction === 'left') {
        container.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    } else {
        container.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeModal();
});



