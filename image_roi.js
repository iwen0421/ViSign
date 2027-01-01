/**
 * 公用图像预处理模块（无 MediaPipe）
 * 作用：从 video 中截取中央手势框，镜像翻转并缩放到固定尺寸，归一化到 [0, 1]
 */
window.ViSignROI = (function () {
  const IMG_SIZE = 64; // 输入模型的图像宽高 (64x64)
  const ROI_RATIO = 0.55; // 中央手势框占画面短边的比例

  const cropCanvas = document.createElement('canvas');
  cropCanvas.width = IMG_SIZE;
  cropCanvas.height = IMG_SIZE;
  const cropCtx = cropCanvas.getContext('2d', { willReadFrequently: true });

  /**
   * 抓取当前帧中央手势区域并转为 Float32Array (长度: 64*64*3)
   */
  function captureFrame(videoEl) {
    const vw = videoEl.videoWidth || 480;
    const vh = videoEl.videoHeight || 360;
    const side = Math.min(vw, vh) * ROI_RATIO;
    const sx = (vw - side) / 2;
    const sy = (vh - side) / 2;

    cropCtx.save();
    cropCtx.clearRect(0, 0, IMG_SIZE, IMG_SIZE);
    // 水平镜像，与前端预览画面保持一致
    cropCtx.translate(IMG_SIZE, 0);
    cropCtx.scale(-1, 1);
    cropCtx.drawImage(videoEl, sx, sy, side, side, 0, 0, IMG_SIZE, IMG_SIZE);
    cropCtx.restore();

    const { data } = cropCtx.getImageData(0, 0, IMG_SIZE, IMG_SIZE);
    const out = new Float32Array(IMG_SIZE * IMG_SIZE * 3);
    let j = 0;
    for (let i = 0; i < data.length; i += 4) {
      out[j++] = data[i] / 255;     // R
      out[j++] = data[i + 1] / 255; // G
      out[j++] = data[i + 2] / 255; // B
    }
    return out;
  }

  /**
   * 获取当前预览 canvas 的数据URL（可选，用于在界面上小图预览）
   */
  function getPreviewDataUrl() {
    return cropCanvas.toDataURL('image/png');
  }

  return {
    IMG_SIZE,
    ROI_RATIO,
    captureFrame,
    getPreviewDataUrl
  };
})();
