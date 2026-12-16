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
    this.nowNum = 0;
    this.imagePathList = imagePathList;
    this.imagePathCount = imagePathList.length;
    this.loadedImageCount = 0;
    this.isAutoPlay = isAutoPlay;
    this.slideIntervalMilliseconds = slideIntervalMilliseconds;

    /** @type {ReturnType<typeof setTimeout> | null} */
    this.timerId = null;
    this.currentOpacityPercent = 0;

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
    if (this.timerId) clearTimeout(this.timerId);
    this.timerId = setTimeout(() => {
      if (this.mainImageBox) this.mainImageBox.textContent = 'Timeout.';
    }, 5000);

    const imagePathList = this.imagePathList;
    const imagePathCount = this.imagePathCount;
    const imageElementList = this.imageElementList;

    for (let i = 0; i < imagePathCount; i++) {
      imageElementList[i] = new Image();
      imageElementList[i].onload = () => {
        this.handleImageLoad();
      };
      imageElementList[i].src = imagePathList[i];
    }
  }

  /** 画像ロード完了時のハンドラ */
  handleImageLoad() {
    if (++this.loadedImageCount >= this.imagePathCount) {
      if (this.timerId) clearTimeout(this.timerId);
      this.createThumbnails();
      this.setupController();
      if (this.mainImageBox) {
        this.mainImageBox.textContent = '';
        this.setupMainImage();
      }
      this.fadeIn(1);
    }
  }

  /** サムネイル作成 */
  createThumbnails() {
    if (!this.thumbArea) return;

    const imagePathCount = this.imagePathCount;
    const imageElementList = this.imageElementList;
    const thumbArea = this.thumbArea;

    for (let i = 0; i < imagePathCount; i++) {
      const thumbBox = document.createElement('div');
      thumbArea.appendChild(thumbBox);

      const thumbAnchor = document.createElement('a');
      thumbAnchor.setAttribute('href', 'javascript:void(0);');

      // カスタムプロパティへの代入を JSDoc で型付け
      const anchorElement = /** @type {HTMLAnchorElement & { num: number }} */ (thumbAnchor);
      anchorElement.num = i;

      anchorElement.onclick = (e) => {
        const target = /** @type {HTMLAnchorElement & { num: number }} */ (e.currentTarget);
        PhotoGallery.changeOpacity(target, 100);
        if (this.timerId) clearTimeout(this.timerId);
        this.changeActiveThumb(this.nowNum, target.num);
        this.changeMainImage(target.num);
        this.nowNum = target.num;
        if (this.isAutoPlay) this.fadeIn(1);
      };
      thumbBox.appendChild(anchorElement);

      const defaultView = document.defaultView;
      if (!defaultView) continue;

      const thumbAStyle = defaultView.getComputedStyle(anchorElement, '');
      const thumbAW = parseFloat(thumbAStyle.width) || 0;
      const thumbAH = parseFloat(thumbAStyle.height) || 0;

      const thumbObjW = thumbAW * 3;
      const thumbObjH = thumbAH * 3;

      const thumbObj = imageElementList[i];
      const aspect = thumbObj.height / thumbObj.width;

      if (aspect <= 0) {
        thumbObj.width = thumbObjW;
        thumbObj.height = thumbObjW * aspect;
      } else {
        thumbObj.height = thumbObjH;
        thumbObj.width = thumbObjH / aspect;
      }

      thumbObj.style.top = `${Math.floor((thumbAH - thumbObj.height) / 2)}px`;
      thumbObj.style.left = `${Math.floor((thumbAW - thumbObj.width) / 2)}px`;

      anchorElement.appendChild(thumbObj);
    }
    this.changeActiveThumb(this.nowNum, 0);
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
      if (this.timerId) clearTimeout(this.timerId);

      this.isAutoPlay = !this.isAutoPlay;
      if (this.isAutoPlay) {
        this.fadeOut(this.currentOpacityPercent);
      }

      updateControllerState();
    };
  }

  /** メインイメージ初期化 */
  setupMainImage() {
    if (!this.mainImageBox) return;

    PhotoGallery.changeOpacity(this.mainImageBox, 0);
    this.changeMainImage(0);
  }

  /**
   * メインイメージ変更
   * @param {number} num
   */
  changeMainImage(num) {
    if (this.mainImageBox) {
      this.mainImageBox.style.backgroundImage = `url(${this.imagePathList[num]})`;
    }
  }

  /**
   * アクティブサムネイル変更
   * @param {number} oldNum
   * @param {number} newNum
   */
  changeActiveThumb(oldNum, newNum) {
    if (!this.thumbArea) return;
    const thumbBoxes = this.thumbArea.children;
    if (thumbBoxes[oldNum]) {
      thumbBoxes[oldNum].removeAttribute('data-active');
    }
    if (thumbBoxes[newNum]) {
      thumbBoxes[newNum].setAttribute('data-active', '');
    }
  }

  /**
   * フェードイン
   * @param {number} opacityPercent
   */
  fadeIn(opacityPercent) {
    if (this.timerId) clearTimeout(this.timerId);

    if (opacityPercent < 95) {
      opacityPercent = Math.ceil(opacityPercent * 1.1);
      PhotoGallery.changeOpacity(this.mainImageBox, opacityPercent);
      this.currentOpacityPercent = opacityPercent;
      this.timerId = setTimeout(() => {
        this.fadeIn(opacityPercent);
      }, 1);
    } else {
      this.currentOpacityPercent = 100;
      PhotoGallery.changeOpacity(this.mainImageBox, 100);
      this.timerId = setTimeout(() => {
        this.fadeOut(100);
      }, this.slideIntervalMilliseconds);
    }
  }

  /**
   * フェードアウト
   * @param {number} opacityPercent
   */
  fadeOut(opacityPercent) {
    if (this.timerId) clearTimeout(this.timerId);

    if (opacityPercent > 5) {
      opacityPercent = Math.floor((opacityPercent / 10) * 9);
      PhotoGallery.changeOpacity(this.mainImageBox, opacityPercent);
      this.currentOpacityPercent = opacityPercent;
      this.timerId = setTimeout(() => {
        this.fadeOut(opacityPercent);
      }, 1);
    } else {
      const newNum = this.nowNum < this.imagePathCount - 1 ? this.nowNum + 1 : 0;
      this.currentOpacityPercent = 0;
      this.changeActiveThumb(this.nowNum, newNum);
      this.changeMainImage(newNum);
      this.fadeIn(1);
      this.nowNum = newNum;
    }
  }

  /**
   * 透明度変更（スタティックメソッド）
   * @param {HTMLElement | string | null} e
   * @param {number} opacityPercent
   */
  static changeOpacity(e, opacityPercent) {
    if (!e) return;
    /** @type {CSSStyleDeclaration | null} */
    let style = null;

    if (typeof e === 'string') {
      const elem = document.getElementById(e);
      if (elem) style = elem.style;
    } else if (typeof e === 'object' && 'style' in e) {
      style = e.style;
    }

    if (style) {
      style.opacity = String(opacityPercent / 100);
    }
  }
}
