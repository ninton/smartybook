const FADE_DURATION_MS = 250;
const THUMB_SCALE = 3;

/**
 * HTMLImageElement.width/height 代入時相当の unsigned long 変換を行う
 * @param {number} value
 * @returns {number}
 */
function toUnsignedLong(value) {
  return value >>> 0;
}

/**
 * サムネイル画像のサイズと中央揃えオフセットを算出する
 * @param {{ anchorWidth: number, anchorHeight: number, imageWidth: number, imageHeight: number, thumbScale: number }} params
 * @returns {{ width: number, height: number, top: number, left: number }}
 */
export function calculateThumbnailLayout({ anchorWidth, anchorHeight, imageWidth, imageHeight, thumbScale }) {
  const scaledWidth = anchorWidth * thumbScale;
  const scaledHeight = anchorHeight * thumbScale;
  const aspect = imageHeight / imageWidth;

  let width;
  let height;
  if (aspect <= 0) {
    width = toUnsignedLong(scaledWidth);
    height = toUnsignedLong(scaledWidth * aspect);
  } else {
    height = toUnsignedLong(scaledHeight);
    width = toUnsignedLong(scaledHeight / aspect);
  }

  const top = Math.floor((anchorHeight - height) / 2);
  const left = Math.floor((anchorWidth - width) / 2);

  return { width, height, top, left };
}

// noinspection JSUnusedGlobalSymbols tplでimportしています
/**
 * スライドショーギャラリー管理クラス
 */
export default class PhotoGallery {
  /**
   * @param {string[]} imagePathList 画像パスの配列
   * @param {boolean} isAutoPlay スライドショー自動再生の初期状態
   * @param {number} slideIntervalMilliseconds 切り替え間隔（ミリ秒）
   */
  constructor(imagePathList, isAutoPlay, slideIntervalMilliseconds) {
    this.mainImageBox = /** @type {HTMLElement | null} */ (document.querySelector('[data-js="main-image-box"]'));
    this.thumbArea = /** @type {HTMLElement | null} */ (document.querySelector('[data-js="thumb-area"]'));
    this.slideToggle = /** @type {HTMLAnchorElement | null} */ (document.querySelector('[data-js="slide-toggle"]'));

    /** @type {HTMLImageElement[]} */
    this.imageElementList = [];
    this.currentImageIndex = 0;
    this.imagePathList = imagePathList;
    this.loadedImageCount = 0;
    this.isAutoPlay = isAutoPlay;
    this.slideIntervalMilliseconds = slideIntervalMilliseconds;

    /** @type {ReturnType<typeof setTimeout> | null} */
    this.timerId = null;

    if (!this.mainImageBox) return;

    if (imagePathList.length > 0) {
      this.mainImageBox.textContent = 'Now Loading...';
      this.preloadImages();
    } else {
      this.mainImageBox.textContent = 'There is no image.';
    }
  }

  /** 画像のプリロード */
  preloadImages() {
    this.clearTimer();
    this.timerId = setTimeout(() => {
      if (this.mainImageBox) this.mainImageBox.textContent = 'Timeout.';
    }, 5000);

    this.imageElementList = this.imagePathList.map((imagePath) => {
      const imageElement = new Image();
      imageElement.onload = () => {
        this.handleImageLoad();
      };
      imageElement.src = imagePath;
      return imageElement;
    });
  }

  /** 画像ロード完了時のハンドラ */
  handleImageLoad() {
    this.loadedImageCount += 1;
    if (this.loadedImageCount < this.imagePathList.length) return;

    this.clearTimer();
    this.createThumbnails();
    this.setupController();
    this.setupMainImage();
    requestAnimationFrame(() => {
      delete this.mainImageBox?.dataset.fading;
    });
    this.scheduleNextSlide();
  }

  /** サムネイル作成 */
  createThumbnails() {
    if (!this.thumbArea) return;

    for (const [imageIndex, thumbObj] of this.imageElementList.entries()) {
      const thumbBox = document.createElement('div');
      this.thumbArea.appendChild(thumbBox);

      const thumbAnchor = document.createElement('a');
      thumbAnchor.setAttribute('href', 'javascript:void(0);');

      thumbAnchor.onclick = () => {
        this.clearTimer();
        this.showImage(imageIndex);
        this.scheduleNextSlide();
      };
      thumbBox.appendChild(thumbAnchor);

      const thumbAnchorStyle = window.getComputedStyle(thumbAnchor);
      const thumbAnchorWidth = parseFloat(thumbAnchorStyle.width) || 0;
      const thumbAnchorHeight = parseFloat(thumbAnchorStyle.height) || 0;

      const { width, height, top, left } = calculateThumbnailLayout({
        anchorWidth: thumbAnchorWidth,
        anchorHeight: thumbAnchorHeight,
        imageWidth: thumbObj.width,
        imageHeight: thumbObj.height,
        thumbScale: THUMB_SCALE,
      });

      thumbObj.width = width;
      thumbObj.height = height;
      thumbObj.style.top = `${top}px`;
      thumbObj.style.left = `${left}px`;

      thumbAnchor.appendChild(thumbObj);
    }
    this.changeActiveThumb(this.currentImageIndex, 0);
  }

  /** コントロールボタン初期化 */
  setupController() {
    if (!this.slideToggle) return;

    const controllerObj = this.slideToggle;
    const updateControllerState = () => {
      const state = this.isAutoPlay ? 'on' : 'off';
      controllerObj.dataset.state = state;
      controllerObj.textContent = `SLIDE SHOW : ${state}`;
    };

    updateControllerState();
    controllerObj.hidden = false;

    controllerObj.onclick = () => {
      this.clearTimer();

      this.isAutoPlay = !this.isAutoPlay;
      if (this.isAutoPlay) {
        this.advanceSlide();
      } else {
        delete this.mainImageBox?.dataset.fading;
      }

      updateControllerState();
    };
  }

  /** メインイメージ初期化 */
  setupMainImage() {
    if (!this.mainImageBox) return;

    this.mainImageBox.textContent = '';
    this.mainImageBox.dataset.fading = '';
    this.changeMainImage(0);
  }

  /**
   * メインイメージ変更
   * @param {number} imageIndex
   */
  changeMainImage(imageIndex) {
    if (this.mainImageBox) {
      this.mainImageBox.style.backgroundImage = `url(${this.imagePathList[imageIndex]})`;
    }
  }

  /**
   * アクティブサムネイル変更
   * @param {number} previousImageIndex
   * @param {number} nextImageIndex
   */
  changeActiveThumb(previousImageIndex, nextImageIndex) {
    if (!this.thumbArea) return;
    const thumbBoxes = this.thumbArea.children;
    thumbBoxes[previousImageIndex]?.removeAttribute('data-active');
    thumbBoxes[nextImageIndex]?.setAttribute('data-active', '');
  }

  /**
   * 指定インデックスの画像を表示する
   * @param {number} imageIndex
   */
  showImage(imageIndex) {
    this.changeActiveThumb(this.currentImageIndex, imageIndex);
    this.changeMainImage(imageIndex);
    this.currentImageIndex = imageIndex;
    delete this.mainImageBox?.dataset.fading;
  }

  /** 次スライドへの遷移を予約する */
  scheduleNextSlide() {
    this.clearTimer();
    if (!this.isAutoPlay) return;

    this.timerId = setTimeout(() => {
      this.advanceSlide();
    }, this.slideIntervalMilliseconds);
  }

  /** フェードアウト後に次のスライドへ遷移する */
  advanceSlide() {
    if (!this.mainImageBox) return;

    this.clearTimer();
    this.mainImageBox.dataset.fading = '';
    this.timerId = setTimeout(() => {
      const nextImageIndex = (this.currentImageIndex + 1) % this.imagePathList.length;
      this.showImage(nextImageIndex);
      this.scheduleNextSlide();
    }, FADE_DURATION_MS);
  }

  /** 実行中のタイマーを解除する */
  clearTimer() {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}
