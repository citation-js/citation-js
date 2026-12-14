const simple = [
  {
    id: 'Q23571040',
    type: 'article-journal',
    title: 'Correlation of the Base Strengths of Amines 1',
    DOI: '10.1021/ja01577a030',
    author: [
      {
        given: 'H. K.',
        family: 'Hall'
      }
    ],
    issued: { 'date-parts': [[1957, 1, 1]] },
    'container-title': 'Journal of the American Chemical Society',
    volume: '79',
    issue: '20',
    page: '5441-5444'
  }
]

const editor = [
  {
    id: 'Q37108228',
    'year-suffix': 'a',
    DOI: '10.1109/MIS.2013.119',
    type: 'article-journal',
    title: 'The Rise of Wikidata',
    issue: '4',
    page: '90-95',
    volume: '28',
    issued: {
      'date-parts': [
        [
          2013,
          1,
          1
        ]
      ]
    },
    accessed: {
      'date-parts': [
        [
          2018,
          7,
          21
        ]
      ]
    },
    'number-of-pages': '6',
    editor: [
      {
        given: 'James',
        family: 'Hendler',
        _ordinal: -1
      },
      {
        given: 'Elena',
        family: 'Simperl',
        _ordinal: -1
      }
    ],
    'container-title': 'IEEE Intelligent Systems',
    author: [
      {
        given: 'Denny',
        family: 'Vrandečić',
        _ordinal: 1
      }
    ]
  }
]

module.exports = {
  ris: {
    simple: [
      simple,
      `TY  - JOUR
AU  - Hall, H. K.
DA  - 1957/1/1/
PY  - 1957
DO  - 10.1021/ja01577a030
ID  - Q23571040
IS  - 20
SP  - 5441-5444
T2  - Journal of the American Chemical Society
TI  - Correlation of the Base Strengths of Amines 1
VL  - 79
ER  -`
    ],
    editor: [
      editor,
      [{
        TY: 'JOUR',
        AU: [
          'Vrandečić, Denny'
        ],
        DA: '2013/1/1/',
        PY: '2013',
        Y2: '2018/7/21/',
        DO: '10.1109/MIS.2013.119',
        IS: '4',
        SP: '90-95',
        T2: 'IEEE Intelligent Systems',
        TI: 'The Rise of Wikidata',
        VL: '28',
        ID: 'Q37108228'
      }],
      { format: 'object' }
    ],
    object: [
      simple,
      [{
        TY: 'JOUR',
        AU: ['Hall, H. K.'],
        DA: '1957/1/1/',
        PY: '1957',
        DO: '10.1021/ja01577a030',
        IS: '20',
        SP: '5441-5444',
        T2: 'Journal of the American Chemical Society',
        TI: 'Correlation of the Base Strengths of Amines 1',
        VL: '79',
        ID: 'Q23571040'
      }],
      { format: 'object' }
    ],
    literal: [
      [{
        type: 'webpage',
        title: 'CDLI Lexical 000002, ex. 065 artifact entry',
        author: [
          { literal: 'Cuneiform Digital Library Iniative (CDLI)' }
        ],
        issued: { 'date-parts': [[2017, 9, 4]] },
        accessed: { 'date-parts': [[2020, 6, 27]] },
        abstract: ' 1N01 , ... \n 1N01 , ABGAL \n 1N01 , KINGAL \n 1N01 , ... \n 1N01 , GAL~a UMUN2 \n 1N01 , GAL~a UMUN2 KU3~a \n 1N01 , DUB~a SANGA~a \n 1N01 , SUG5 SAG \n 1N01 , UB SAG \n N , ... ',
        id: 'P000001',
        number: 'P000001',
        URL: 'https://cdli.ucla.edu/P000001',
        language: 'undetermined'
      }],
      [{
        AB: ' 1N01 , ... \n 1N01 , ABGAL \n 1N01 , KINGAL \n 1N01 , ... \n 1N01 , GAL~a UMUN2 \n 1N01 , GAL~a UMUN2 KU3~a \n 1N01 , DUB~a SANGA~a \n 1N01 , SUG5 SAG \n 1N01 , UB SAG \n N , ... ',
        AU: ['Cuneiform Digital Library Iniative (CDLI)'],
        DA: '2017/9/4/',
        PY: '2017',
        ID: 'P000001',
        LA: 'undetermined',
        M1: '2020/6/27/',
        TI: 'CDLI Lexical 000002, ex. 065 artifact entry',
        TY: 'ELEC',
        UR: 'https://cdli.ucla.edu/P000001'
      }],
      { format: 'object' }
    ],
    'old specification': [
      [{
        type: 'webpage',
        title: 'CDLI Lexical 000002, ex. 065 artifact entry',
        author: [
          { literal: 'Cuneiform Digital Library Iniative (CDLI)' }
        ],
        issued: { 'date-parts': [[2017, 9, 4]] },
        accessed: { 'date-parts': [[2020, 6, 27]] },
        abstract: ' 1N01 , ... \n 1N01 , ABGAL \n 1N01 , KINGAL \n 1N01 , ... \n 1N01 , GAL~a UMUN2 \n 1N01 , GAL~a UMUN2 KU3~a \n 1N01 , DUB~a SANGA~a \n 1N01 , SUG5 SAG \n 1N01 , UB SAG \n N , ... ',
        id: 'P000001',
        number: 'P000001',
        URL: 'https://cdli.ucla.edu/P000001',
        language: 'undetermined'
      }],
      [{
        A1: ['Cuneiform Digital Library Iniative (CDLI)'],
        PY: '2017',
        ID: 'P000001',
        N2: ' 1N01 , ... \n 1N01 , ABGAL \n 1N01 , KINGAL \n 1N01 , ... \n 1N01 , GAL~a UMUN2 \n 1N01 , GAL~a UMUN2 KU3~a \n 1N01 , DUB~a SANGA~a \n 1N01 , SUG5 SAG \n 1N01 , UB SAG \n N , ... ',
        T1: 'CDLI Lexical 000002, ex. 065 artifact entry',
        TY: 'ELEC',
        UR: 'https://cdli.ucla.edu/P000001',
        Y1: '2017/9/4/'
      }],
      { format: 'object', spec: 'old' }
    ],
    'ISSN/ISBN': [
      [{
        type: 'treaty',
        ISBN: '978-1234567890'
      }],
      [{
        TY: 'GEN',
        SN: '978-1234567890'
      }],
      { format: 'object' }
    ],
    keywords: [
      [{
        type: 'article-journal',
        keyword: 'red,blue'
      }],
      [{
        TY: 'JOUR',
        KW: ['red', 'blue']
      }],
      { format: 'object' }
    ],
    'date with season': [
      [{
        type: 'article-journal',
        issued: { 'date-parts': [[2022]], season: 'Summer' }
      }],
      [{
        TY: 'JOUR',
        DA: '2022///Summer',
        PY: '2022'
      }],
      { format: 'object' }
    ],
    'http://localhost:2354/articles/cdlj/2021-2': [
      [{
        accessed: { 'date-parts': [[2023, 11, 1]] },
        author: [{ family: 'Greco', given: 'Angela' }],
        'available-date': { 'date-parts': [[2022, 1, 24]] },
        'container-title': 'Cuneiform Digital Library Journal',
        'container-title-short': 'CDLJ',
        ISSN: '1540-8779',
        issue: 2,
        issued: { 'date-parts': [[2021]] },
        title: 'An Archive of Pasture Plots from Ur-III Ĝirsu',
        type: 'article-journal',
        URL: 'https://cdli.mpiwg-berlin.mpg.de/articles/cdlj/2021-2',
        volume: '2021'
      }],
      [{
        TY: 'JOUR',
        AU: ['Greco, Angela'],
        DA: '2021///',
        PY: '2021',
        ET: '2022/1/24/',
        IS: 2,
        J2: 'CDLJ',
        SN: '1540-8779',
        T2: 'Cuneiform Digital Library Journal',
        TI: 'An Archive of Pasture Plots from Ur-III Ĝirsu',
        UR: 'https://cdli.mpiwg-berlin.mpg.de/articles/cdlj/2021-2',
        VL: '2021',
        Y2: '2023/11/1/'
      }],
      { format: 'object' }
    ],
    'literal date': [
      [{
        author: [{ family: 'Virolleaud', given: 'Charles' }],
        type: 'document',
        issued: [{ literal: '1908-1912' }]
      }],
      [{
        TY: 'GEN',
        AU: ['Virolleaud, Charles']
      }],
      { format: 'object' }
    ],
    'archive fields': [
      [{
        type: 'document',
        title: '朱家驊函稿',
        author: [{ literal: '朱家驊' }],
        editor: [{ literal: '王某' }],
        archive: '中央研究院近代史研究所檔案館',
        archive_location: '301-01-09-001',
        issued: { 'date-parts': [[1937]] }
      }],
      [{
        TY: 'GEN',
        AU: ['朱家驊'],
        DA: '1937///',
        PY: '1937',
        TI: '朱家驊函稿',
        A2: ['王某'],
        AN: '301-01-09-001',
        DB: '中央研究院近代史研究所檔案館'
      }],
      { format: 'object' }
    ],
    'missing type': [
      [{
        title: 'A title',
        author: [{ literal: 'Foo, Bar' }],
        issued: { 'date-parts': [[2017, 1, 1]] },
        publisher: 'PUBLISHER',
        URL: 'http://dx.doi.org/10.1234/publisher.999999'
      }],
      [{
        TY: 'GEN',
        AU: ['Foo, Bar'],
        DA: '2017/1/1/',
        PY: '2017',
        PB: 'PUBLISHER',
        TI: 'A title',
        UR: 'http://dx.doi.org/10.1234/publisher.999999'
      }],
      { format: 'object' }
    ]
  }
}
