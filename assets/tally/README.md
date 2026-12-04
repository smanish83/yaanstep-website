# Yaanstep Tally detector files

- `model/`: YOLOv8n object detector (80 COCO classes) in TensorFlow.js graph-model format, by Ultralytics, version 8.0.57. Copied from https://github.com/Hyuto/yolov8-tfjs (`public/yolov8n_web_model`). The model metadata states its licence as GPL-3.0; Ultralytics now publishes YOLOv8 under AGPL-3.0 and sells a separate commercial licence. Review this before using the model in a closed-source or paid product.
- `../vendor/tf.min.js`: TensorFlow.js 4.22.0 (Apache-2.0), from the npm package `@tensorflow/tfjs`.

To swap the detector, replace `model/` and adjust the decoding in `../tally.js` (`detectRegion`).
