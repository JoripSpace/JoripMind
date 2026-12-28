-- 원래 문구 그대로인 글과 안내만 다듬는다. 직접 고친 내용은 바꾸지 않는다.
UPDATE posts SET title='상담을 합니다' WHERE board='steps' AND slug='steps-3' AND title='첫 상담을 합니다';
UPDATE posts SET body='<p>본인이나 다른 사람의 생명이 위험할 때, 법에서 정한 때에는 필요한 곳에 알립니다. 상담에서 먼저 설명해 드립니다.</p>' WHERE board='secrets' AND slug='secrets-3' AND body='<p>본인이나 다른 사람의 생명이 위험할 때, 법에서 정한 때에는 필요한 곳에 알립니다. 첫 상담에서 먼저 설명해 드립니다.</p>';
UPDATE posts SET excerpt='본인이나 다른 사람의 생명이 위험할 때, 법에서 정한 때에는 필요한 곳에 알립니다. 상담에서 먼저 설명해 드립니다.' WHERE board='secrets' AND slug='secrets-3' AND excerpt='본인이나 다른 사람의 생명이 위험할 때, 법에서 정한 때에는 필요한 곳에 알립니다. 첫 상담에서 먼저 설명해 드립니다.';
UPDATE boards SET description='맨 위 글의 제목은 상담센터 이름이며, 전화번호와 주소, 안내가 홈페이지 전체에 표시됩니다.' WHERE slug='info' AND description='첫 번째 글의 제목은 상담센터 이름이며, 전화번호와 주소, 안내가 홈페이지 전체에 표시됩니다.';
UPDATE boards SET description='앞의 6개 글이 메인 화면의 물 위에 떠 있습니다. 제목은 열두 글자 안팎의 말, 요약은 눌렀을 때 나오는 답입니다.' WHERE slug='thoughts' AND description='앞의 6개 글이 첫 화면의 물 위에 떠 있습니다. 제목은 열두 글자 안팎의 말, 요약은 눌렀을 때 나오는 답입니다.';
UPDATE boards SET name='상담까지' WHERE slug='steps' AND name='첫 상담까지';
