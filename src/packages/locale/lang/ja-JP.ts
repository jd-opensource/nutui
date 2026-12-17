import { BaseLang } from './baseLang'
class Lang extends BaseLang {
  save = '保存'
  confirm = '確認'
  cancel = 'キャンセル'
  done = '完了'
  noData = 'データがありません'
  placeholder = '入力してください'
  select = '選択してください'
  video = {
    errorTip: '動画の読み込みに失敗しました',
    clickRetry: 'タップして再試行'
  }

  fixednav = {
    activeText: 'ナビを閉じる',
    unActiveText: 'ナビを開く'
  }

  pagination = {
    prev: '前へ',
    next: '次へ'
  }

  calendaritem = {
    weekdays: ['日', '月', '火', '水', '木', '金', '土'],
    end: '終了',
    start: '開始',
    title: '日付選択',
    monthTitle: (year: number, month: number) => `${year}年${month}月`,
    today: '今日'
  }

  calendarcard = {
    weekdays: ['日', '月', '火', '水', '木', '金', '土'],
    end: '終了',
    start: '開始',
    title: '日付選択',
    monthTitle: (year: number, month: number) => `${year}年${month}月`,
    today: '今日'
  }

  shortpassword = {
    title: 'パスワードを入力してください',
    desc: '本人確認',
    tips: 'パスワードをお忘れの方'
  }

  uploader = {
    ready: '準備完了',
    readyUpload: 'アップロードの準備完了',
    waitingUpload: 'アップロード待ち',
    uploading: 'アップロード中',
    success: 'アップロードが完了しました',
    error: 'アップロードに失敗しました'
  }

  countdown = {
    day: '日',
    hour: '時間',
    minute: '分',
    second: '秒'
  }

  address = {
    selectRegion: '地域を選択してください',
    deliveryTo: '配送先',
    chooseAnotherAddress: '別の住所を選択'
  }

  signature = {
    reSign: '署名し直す',
    unSupportTpl: `申し訳ありません。現在のブラウザは Canvas に対応していないため、このコントロールは使用できません！`
  }

  ecard = {
    chooseText: '選択してください',
    otherValueText: 'その他の金額',
    placeholder: '入力してください'
  }

  timeselect = {
    pickupTime: '受け取り時間'
  }

  sku = {
    buyNow: '今すぐ購入',
    buyNumber: '購入数量',
    addToCart: 'カートに追加'
  }

  skuheader = {
    skuId: '商品番号'
  }

  addresslist = {
    addAddress: '新しい住所を追加',
    default: 'デフォルト'
  }

  comment = {
    complaintsText: 'クレームがあります',
    additionalReview: (day: number) => `購入から${day}日後の追加レビュー`,
    additionalImages: (length: number) => `追加レビューの画像が${length}枚あります`
  }

  infiniteloading = {
    loading: '読み込み中...',
    pullTxt: '離して更新',
    loadMoreTxt: 'これ以上は表示できません'
  }

  datepicker = {
    year: '年',
    month: '月',
    day: '日',
    hour: '時',
    min: '分',
    seconds: '秒'
  }

  audiooperate = {
    back: '巻き戻し',
    start: '開始',
    pause: '一時停止',
    forward: '早送り',
    mute: 'ミュート'
  }

  pullrefresh = {
    pulling: '引っ張って更新...',
    loosing: '離して更新...',
    loading: '読み込み中...',
    complete: '更新が完了しました'
  }
}
export default Lang
