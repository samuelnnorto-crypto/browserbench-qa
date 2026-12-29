window.BenchData = {
  "schema": 1,
  "fixture": "demo/index.html",
  "pixelRatio": 1,
  "cases": [
    {
      "engine": "chromium",
      "version": "161.0.8219.4",
      "width": 375,
      "height": 555,
      "builds": {
        "baseline": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 227.06,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "chromium-375x555-baseline.png"
        },
        "regression": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [
            {
              "type": "viewport",
              "label": "Total price",
              "px": 20.94,
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              },
              "limit": {
                "x": 0,
                "y": 0,
                "w": 375,
                "h": 555
              }
            },
            {
              "type": "clipped",
              "label": "Total price",
              "px": 56.94,
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              },
              "limit": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            }
          ],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "chromium-375x555-regression.png",
          "diff": {
            "changed": 1340,
            "pixels": 208125,
            "bbox": [
              227,
              404,
              339,
              422
            ],
            "threshold": 15,
            "file": "chromium-375x555-regression-diff.png"
          }
        },
        "fixed": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 227.06,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "chromium-375x555-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 208125,
            "bbox": null,
            "threshold": 15,
            "file": "chromium-375x555-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "chromium",
      "version": "161.0.8219.4",
      "width": 820,
      "height": 550,
      "builds": {
        "baseline": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "chromium-820x550-baseline.png"
        },
        "regression": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "chromium-820x550-regression.png",
          "diff": {
            "changed": 0,
            "pixels": 451000,
            "bbox": null,
            "threshold": 15,
            "file": "chromium-820x550-regression-diff.png"
          }
        },
        "fixed": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "chromium-820x550-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 451000,
            "bbox": null,
            "threshold": 15,
            "file": "chromium-820x550-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "chromium",
      "version": "161.0.8219.4",
      "width": 1280,
      "height": 575,
      "builds": {
        "baseline": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.19,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.19,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.19,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "chromium-1280x575-baseline.png"
        },
        "regression": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.19,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.19,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.19,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "chromium-1280x575-regression.png",
          "diff": {
            "changed": 0,
            "pixels": 736000,
            "bbox": null,
            "threshold": 15,
            "file": "chromium-1280x575-regression-diff.png"
          }
        },
        "fixed": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.19,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.19,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.19,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "chromium-1280x575-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 736000,
            "bbox": null,
            "threshold": 15,
            "file": "chromium-1280x575-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "firefox",
      "version": "162.0.1",
      "width": 375,
      "height": 555,
      "builds": {
        "baseline": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 227.05,
                "y": 398.3,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "firefox-375x555-baseline.png"
        },
        "regression": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [
            {
              "type": "viewport",
              "label": "Total price",
              "px": 20.95,
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.95,
                "h": 28
              },
              "limit": {
                "x": 0,
                "y": 0,
                "w": 375,
                "h": 555
              }
            },
            {
              "type": "clipped",
              "label": "Total price",
              "px": 56.95,
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.95,
                "h": 28
              },
              "limit": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            }
          ],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "firefox-375x555-regression.png",
          "diff": {
            "changed": 1225,
            "pixels": 208125,
            "bbox": [
              228,
              404,
              339,
              422
            ],
            "threshold": 15,
            "file": "firefox-375x555-regression-diff.png"
          }
        },
        "fixed": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 227.05,
                "y": 398.3,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "firefox-375x555-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 208125,
            "bbox": null,
            "threshold": 15,
            "file": "firefox-375x555-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "firefox",
      "version": "162.0.1",
      "width": 820,
      "height": 550,
      "builds": {
        "baseline": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.03,
                "y": 326.75,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "firefox-820x550-baseline.png"
        },
        "regression": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.03,
                "y": 326.75,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "firefox-820x550-regression.png",
          "diff": {
            "changed": 0,
            "pixels": 451000,
            "bbox": null,
            "threshold": 15,
            "file": "firefox-820x550-regression-diff.png"
          }
        },
        "fixed": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.03,
                "y": 326.75,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "firefox-820x550-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 451000,
            "bbox": null,
            "threshold": 15,
            "file": "firefox-820x550-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "firefox",
      "version": "162.0.1",
      "width": 1280,
      "height": 575,
      "builds": {
        "baseline": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.2,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.2,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.2,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "firefox-1280x575-baseline.png"
        },
        "regression": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.2,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.2,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.2,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "firefox-1280x575-regression.png",
          "diff": {
            "changed": 0,
            "pixels": 736000,
            "bbox": null,
            "threshold": 15,
            "file": "firefox-1280x575-regression-diff.png"
          }
        },
        "fixed": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.2,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.2,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.95,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.2,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "firefox-1280x575-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 736000,
            "bbox": null,
            "threshold": 15,
            "file": "firefox-1280x575-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "webkit",
      "version": "27.2",
      "width": 375,
      "height": 555,
      "builds": {
        "baseline": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 227.06,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "webkit-375x555-baseline.png"
        },
        "regression": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [
            {
              "type": "viewport",
              "label": "Total price",
              "px": 20.94,
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              },
              "limit": {
                "x": 0,
                "y": 0,
                "w": 375,
                "h": 555
              }
            },
            {
              "type": "clipped",
              "label": "Total price",
              "px": 56.94,
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              },
              "limit": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            }
          ],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 284,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "webkit-375x555-regression.png",
          "diff": {
            "changed": 1188,
            "pixels": 208125,
            "bbox": [
              228,
              404,
              339,
              422
            ],
            "threshold": 15,
            "file": "webkit-375x555-regression-diff.png"
          }
        },
        "fixed": {
          "width": 375,
          "height": 555,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 36,
                "y": 272.8,
                "w": 303,
                "h": 32.5
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 36,
                "y": 379.3,
                "w": 303,
                "h": 66
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 227.06,
                "y": 398.3,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 36,
                "y": 445.3,
                "w": 303,
                "h": 45
              }
            }
          ],
          "file": "webkit-375x555-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 208125,
            "bbox": null,
            "threshold": 15,
            "file": "webkit-375x555-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "webkit",
      "version": "27.2",
      "width": 820,
      "height": 550,
      "builds": {
        "baseline": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "webkit-820x550-baseline.png"
        },
        "regression": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "webkit-820x550-regression.png",
          "diff": {
            "changed": 0,
            "pixels": 451000,
            "bbox": null,
            "threshold": 15,
            "file": "webkit-820x550-regression-diff.png"
          }
        },
        "fixed": {
          "width": 820,
          "height": 550,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 397.72,
                "y": 158,
                "w": 371.27,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 397.72,
                "y": 298.75,
                "w": 371.27,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 657.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 397.72,
                "y": 381.75,
                "w": 371.27,
                "h": 52
              }
            }
          ],
          "file": "webkit-820x550-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 451000,
            "bbox": null,
            "threshold": 15,
            "file": "webkit-820x550-fixed-diff.png"
          }
        }
      }
    },
    {
      "engine": "webkit",
      "version": "27.2",
      "width": 1280,
      "height": 575,
      "builds": {
        "baseline": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.19,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.19,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.19,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "webkit-1280x575-baseline.png"
        },
        "regression": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.19,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.19,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.19,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "webkit-1280x575-regression.png",
          "diff": {
            "changed": 0,
            "pixels": 736000,
            "bbox": null,
            "threshold": 15,
            "file": "webkit-1280x575-regression-diff.png"
          }
        },
        "fixed": {
          "width": 1280,
          "height": 575,
          "checked": 4,
          "findings": [],
          "targets": [
            {
              "label": "Trip title",
              "rect": {
                "x": 622.19,
                "y": 158,
                "w": 422.8,
                "h": 38.75
              }
            },
            {
              "label": "Fare row",
              "rect": {
                "x": 622.19,
                "y": 298.75,
                "w": 422.8,
                "h": 83
              }
            },
            {
              "label": "Total price",
              "rect": {
                "x": 933.05,
                "y": 326.75,
                "w": 111.94,
                "h": 28
              }
            },
            {
              "label": "Continue button",
              "rect": {
                "x": 622.19,
                "y": 381.75,
                "w": 422.8,
                "h": 52
              }
            }
          ],
          "file": "webkit-1280x575-fixed.png",
          "diff": {
            "changed": 0,
            "pixels": 736000,
            "bbox": null,
            "threshold": 15,
            "file": "webkit-1280x575-fixed-diff.png"
          }
        }
      }
    }
  ]
};
