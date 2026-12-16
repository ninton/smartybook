import PhotoGallery from './js/photo-gallery.js';

// 画像ファイルの配列をSmartyでJSON文字列化して安全かつシンプルに渡す
const imagePathList = {{$imagePathList|json_encode}};
const isAutoPlay = {{$isAutoPlay|json_encode}};
const slideIntervalMilliseconds = {{$slideIntervalMilliseconds}};

new PhotoGallery(imagePathList, isAutoPlay, slideIntervalMilliseconds);
