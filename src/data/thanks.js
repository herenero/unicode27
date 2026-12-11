// 행사 종료 후 메인에 표시하는 감사 인사와 강연 녹화 링크입니다.
// 제목의 원하는 위치에 \n을 넣으면 줄바꿈됩니다.
// 섹션을 숨기려면 show를 false로 바꾸세요.
export const thanks = {
  show: true,
  heading: '함께해 주셔서\n감사합니다',
  paragraphs: [
    'UNICODE 27을 찾아 주신 모든 참가자분들께 진심으로 감사드립니다.',
    '현장에서 놓친 강연이나 다시 듣고 싶은 세션은 녹화 영상으로 만나 보세요.',
  ],
  recordings: {
    label: '강연 다시 보기',
    href: 'https://www.youtube.com/playlist?list=PLQO8ZTaewWs8',
  },
};
