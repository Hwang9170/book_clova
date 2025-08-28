window.Stories = (function(){
  function presets(){
    return [
      {
        id: 'p_rocket',
        title: '작은 로켓의 모험',
        pages: [
          { title: '출발!', text: '작은 로켓이 반짝이는 별을 향해 출발해요!', image: 'assets/rocket.svg' },
          { title: '구름 친구', text: '몽실몽실 구름을 만나 인사해요.', image: 'assets/cloud.svg' },
          { title: '반짝별', text: '반짝이는 별이 길을 밝혀 줘요.', image: 'assets/star.svg' },
          { title: '집으로', text: '무사히 집으로! 내일 또 떠나자!', image: 'assets/rocket.svg' },
        ]
      },
      {
        id: 'p_cloud',
        title: '구름 위 산책',
        pages: [
          { title: '몽글몽글', text: '부드러운 구름 위를 살금살금 걸어요.', image: 'assets/cloud.svg' },
          { title: '하늘 놀이터', text: '새들과 숨바꼭질!', image: 'assets/star.svg' },
          { title: '햇살 이불', text: '따뜻한 햇살이 포근하게 안아줘요.', image: 'assets/cloud.svg' },
          { title: '굿나잇', text: '안녕, 구름 친구들!', image: 'assets/star.svg' },
        ]
      }
    ];
  }
  function findById(id){ return presets().find(b=>b.id===id); }
  return { presets, findById };
})();
