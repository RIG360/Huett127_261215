var APP_DATA = {
  "scenes": [
    {
      "id": "0-dach_bersicht",
      "name": "Dach_Übersicht",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.552117605103522,
          "pitch": 0.49532916346424116,
          "rotation": 0,
          "target": "1-dach_straenseite_w"
        },
        {
          "yaw": 2.4146363000559905,
          "pitch": 0.7196161223420958,
          "rotation": 0,
          "target": "4-dach_hofseite_so"
        },
        {
          "yaw": 0.09567845121685181,
          "pitch": 0.25190114362867533,
          "rotation": 0,
          "target": "2-dach_straenseite_nw"
        },
        {
          "yaw": 1.4988461210747364,
          "pitch": 0.1371013534757246,
          "rotation": 0,
          "target": "3-dach_straenseite_no"
        },
        {
          "yaw": 2.0059478027352267,
          "pitch": 0.21903816359451866,
          "rotation": 0,
          "target": "4-dach_hofseite_so"
        },
        {
          "yaw": 2.1747834491229128,
          "pitch": 0.3043972348275634,
          "rotation": 0,
          "target": "5-hof_oben"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-dach_straenseite_w",
      "name": "Dach_Straßenseite_W",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -2.5180786793329535,
        "pitch": -0.00802327423452276,
        "fov": 1.5818567775838484
      },
      "linkHotspots": [
        {
          "yaw": -2.593378423001777,
          "pitch": 0.05161991488378348,
          "rotation": 0,
          "target": "2-dach_straenseite_nw"
        },
        {
          "yaw": -1.3933695528409658,
          "pitch": -0.26178744292404943,
          "rotation": 3.141592653589793,
          "target": "0-dach_bersicht"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-dach_straenseite_nw",
      "name": "Dach_Straßenseite_NW",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": 2.3414047618310434,
        "pitch": 0.017122059962416003,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.6298757140190574,
          "pitch": 0.10591885413205304,
          "rotation": 0,
          "target": "1-dach_straenseite_w"
        },
        {
          "yaw": -2.4658159443964216,
          "pitch": 0.05189533017821013,
          "rotation": 0,
          "target": "3-dach_straenseite_no"
        },
        {
          "yaw": -1.0996143600054733,
          "pitch": -0.23113562862170767,
          "rotation": 3.141592653589793,
          "target": "0-dach_bersicht"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dach_straenseite_no",
      "name": "Dach_Straßenseite_NO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": 1.3024163653147536,
        "pitch": 0.02576220948492214,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.17403705280962356,
          "pitch": 0.09704285370007959,
          "rotation": 0,
          "target": "2-dach_straenseite_nw"
        },
        {
          "yaw": -0.6813942932600856,
          "pitch": -0.15127372795541838,
          "rotation": 3.141592653589793,
          "target": "0-dach_bersicht"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dach_hofseite_so",
      "name": "Dach_Hofseite_SO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -1.2545389003973337,
        "pitch": 0.07063194773956916,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.241545430781656,
          "pitch": 0.1706690541067637,
          "rotation": 0,
          "target": "3-dach_straenseite_no"
        },
        {
          "yaw": 3.121662482478831,
          "pitch": 0.3670635981975874,
          "rotation": 0,
          "target": "5-hof_oben"
        },
        {
          "yaw": -2.703238368055997,
          "pitch": -0.15841265462710474,
          "rotation": 3.141592653589793,
          "target": "0-dach_bersicht"
        },
        {
          "yaw": 1.2132142328922093,
          "pitch": 0.9518032738048952,
          "rotation": 0,
          "target": "8-hoftrakt_dach"
        },
        {
          "yaw": 2.5915689257506562,
          "pitch": 1.252178467109637,
          "rotation": 0,
          "target": "7-hof_unten"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-hof_oben",
      "name": "Hof_oben",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -1.7577461911993773,
        "pitch": -0.01632287988095804,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.8385679245868829,
          "pitch": 0.14934590950355364,
          "rotation": 0,
          "target": "4-dach_hofseite_so"
        },
        {
          "yaw": 3.0463359869948192,
          "pitch": 0.23028557577526776,
          "rotation": 0,
          "target": "6-dach_hofseite_s"
        },
        {
          "yaw": -2.824063666072945,
          "pitch": -0.32455010352154545,
          "rotation": 3.141592653589793,
          "target": "0-dach_bersicht"
        },
        {
          "yaw": -0.21992077913041364,
          "pitch": 1.316985811503928,
          "rotation": 0,
          "target": "7-hof_unten"
        },
        {
          "yaw": -0.22282457090880747,
          "pitch": 0.6026313215555454,
          "rotation": 0,
          "target": "8-hoftrakt_dach"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-dach_hofseite_s",
      "name": "Dach_Hofseite_S",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6279891789116903,
          "pitch": 0.23593637685674196,
          "rotation": 0,
          "target": "5-hof_oben"
        },
        {
          "yaw": -2.1031008400772038,
          "pitch": 0.13012306714063016,
          "rotation": 0,
          "target": "1-dach_straenseite_w"
        },
        {
          "yaw": -1.5364420182715506,
          "pitch": -0.4823556867263079,
          "rotation": 3.141592653589793,
          "target": "0-dach_bersicht"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-hof_unten",
      "name": "Hof_unten",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -2.6524985581262754,
        "pitch": -0.03774463464974431,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.091478358494074,
          "pitch": -1.3615350749238964,
          "rotation": 0,
          "target": "5-hof_oben"
        },
        {
          "yaw": -1.1818699315003194,
          "pitch": -1.0374105943987555,
          "rotation": 3.141592653589793,
          "target": "8-hoftrakt_dach"
        },
        {
          "yaw": -1.9402460965068364,
          "pitch": -1.1663169028267166,
          "rotation": 0,
          "target": "4-dach_hofseite_so"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-hoftrakt_dach",
      "name": "Hoftrakt_Dach",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -1.8049785061380028,
        "pitch": 0.00199145257846034,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.018696133570173856,
          "pitch": 0.6030027064403001,
          "rotation": 0,
          "target": "9-hoftrakt_feuermauer_o"
        },
        {
          "yaw": 1.4925008745162023,
          "pitch": 0.4256188256422373,
          "rotation": 0,
          "target": "10-hoftrakt_feuermauer_s"
        },
        {
          "yaw": -2.5475413809881964,
          "pitch": -0.5714978564202067,
          "rotation": 0,
          "target": "4-dach_hofseite_so"
        },
        {
          "yaw": 3.131549361262495,
          "pitch": -0.2910941514526115,
          "rotation": 0,
          "target": "5-hof_oben"
        },
        {
          "yaw": 3.082308926499474,
          "pitch": 0.7106566361196798,
          "rotation": 3.141592653589793,
          "target": "7-hof_unten"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-hoftrakt_feuermauer_o",
      "name": "Hoftrakt_Feuermauer_O",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.165397743835346,
          "pitch": 0.07927827397457854,
          "rotation": 0,
          "target": "10-hoftrakt_feuermauer_s"
        },
        {
          "yaw": -1.1644756927860485,
          "pitch": -0.3941433176754874,
          "rotation": 3.141592653589793,
          "target": "8-hoftrakt_dach"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-hoftrakt_feuermauer_s",
      "name": "Hoftrakt_Feuermauer_S",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -1.600915109992819,
        "pitch": 0.04001973546111692,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9968365417218923,
          "pitch": 0.1784922590691984,
          "rotation": 0,
          "target": "9-hoftrakt_feuermauer_o"
        },
        {
          "yaw": -1.6544094015844024,
          "pitch": -0.21161747453518842,
          "rotation": 15.707963267948973,
          "target": "8-hoftrakt_dach"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Hütt127_261215",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
