var APP_DATA = {
  "scenes": [
    {
      "id": "0-living",
      "name": "LIVING",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.01703097544800869,
        "pitch": 0.06212211432933046,
        "fov": 1.2579409239652903
      },
      "linkHotspots": [
        {
          "yaw": -0.9571695329343619,
          "pitch": 0.0094709945194289,
          "rotation": 0,
          "target": "1-fyr"
        },
        {
          "yaw": -0.01703097544800869,
          "pitch": 0.06212211432933046,
          "rotation": 0,
          "target": "0-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-fyr",
      "name": "FYR",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.005330746824631305,
        "pitch": -0.0031660554567807253,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.005330746508871442,
          "pitch": -0.003166055342459728,
          "rotation": 0,
          "target": "1-fyr"
        },
        {
          "yaw": 0.8098976755361562,
          "pitch": 0.028588808500082052,
          "rotation": 0,
          "target": "0-living"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
