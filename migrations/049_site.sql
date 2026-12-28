CREATE INDEX idx_public_posts_order ON posts(board,display_order,id) WHERE deleted_at IS NULL AND approval_status='approved' AND visibility='public';
CREATE INDEX idx_consultation_recent ON form_submissions(form_id,created_at DESC,id,status);
UPDATE site_settings SET setting_value='["dashboard","users","posts","media","settings","modules","audit","forms"]' WHERE setting_key='enabled_modules';
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('info','기본 정보','첫 번째 글의 제목은 상담센터 이름이며, 전화번호와 주소, 안내가 홈페이지 전체에 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('info-phone','info','phone','전화번호','text',1,'[]','','02-000-0000',0,unixepoch()*1000,unixepoch()*1000),
 ('info-address','info','address','주소','text',1,'[]','','',1,unixepoch()*1000,unixepoch()*1000),
 ('info-hours','info','hours','상담 시간 안내','text',0,'[]','','',2,unixepoch()*1000,unixepoch()*1000),
 ('info-notice','info','notice','오시는 길 안내','textarea',0,'[]','한 줄에 하나씩 적습니다.','',3,unixepoch()*1000,unixepoch()*1000),
 ('info-business','info','business','사업자 정보','text',0,'[]','','사업자등록번호 000-00-00000',4,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('info','info-1','조립마음상담','','<p>조립마음상담</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('info-1','info-phone','02-000-0000'),
 ('info-1','info-address','서울특별시 서대문구 조립길 8, 2층'),
 ('info-1','info-hours','평일 오전 10시부터 밤 9시까지, 토요일은 오후 5시까지입니다.'),
 ('info-1','info-notice','간판이 작습니다. 1층 꽃집 옆 나무 문으로 들어오세요
대기실에서 다른 분과 마주치지 않도록 상담 사이에 20분을 둡니다'),
 ('info-1','info-business','사업자등록번호 000-00-00000'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='info' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('thoughts','떠 있는 말','앞의 6개 글이 첫 화면의 물 위에 떠 있습니다. 제목은 열두 글자 안팎의 말, 요약은 눌렀을 때 나오는 답입니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('thoughts','thoughts-1','자꾸 눈치를 봐요','상대의 표정을 먼저 살피게 된 때가 언제부터였는지, 그 순간을 하나씩 같이 떠올려 봅니다.','<p>상대의 표정을 먼저 살피게 된 때가 언제부터였는지, 그 순간을 하나씩 같이 떠올려 봅니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('thoughts','thoughts-2','잠이 오지 않아요','밤마다 되풀이되는 생각을 종이에 옮겨 보는 것부터 시작합니다. 잠에 드는 습관도 함께 살핍니다.','<p>밤마다 되풀이되는 생각을 종이에 옮겨 보는 것부터 시작합니다. 잠에 드는 습관도 함께 살핍니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('thoughts','thoughts-3','괜찮은 척했어요','괜찮지 않았던 날을 말해도 되는 자리입니다. 어디서부터 이야기하셔도 됩니다.','<p>괜찮지 않았던 날을 말해도 되는 자리입니다. 어디서부터 이야기하셔도 됩니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('thoughts','thoughts-4','우리는 매번 싸워요','누가 옳은지 가리지 않습니다. 다툼이 시작되는 지점을 두 분과 함께 천천히 되짚습니다.','<p>누가 옳은지 가리지 않습니다. 다툼이 시작되는 지점을 두 분과 함께 천천히 되짚습니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('thoughts','thoughts-5','아이가 말을 안 해요','아이와 부모님을 따로 만납니다. 아이가 말한 내용은 아이와 정한 만큼만 전해 드립니다.','<p>아이와 부모님을 따로 만납니다. 아이가 말한 내용은 아이와 정한 만큼만 전해 드립니다.</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('thoughts','thoughts-6','아무것도 하기 싫어요','쉬어도 나아지지 않은 지 2주가 넘었다면, 지금 상태를 검사로 먼저 확인해 보셔도 좋습니다.','<p>쉬어도 나아지지 않은 지 2주가 넘었다면, 지금 상태를 검사로 먼저 확인해 보셔도 좋습니다.</p>',5,'published',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('areas','상담 분야','제목과 요약, 시간과 비용이 순서대로 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('areas-time','areas','time','한 번에 걸리는 시간','text',1,'[]','','50분',0,unixepoch()*1000,unixepoch()*1000),
 ('areas-price','areas','price','비용','text',1,'[]','','90,000원',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('areas','areas-1','개인 상담','우울, 불안, 일과 관계에서 반복되는 어려움을 다룹니다.','<p>우울, 불안, 일과 관계에서 반복되는 어려움을 다룹니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-2','부부·커플 상담','두 분이 함께 오시고, 필요하면 한 분씩 따로 만납니다.','<p>두 분이 함께 오시고, 필요하면 한 분씩 따로 만납니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-3','청소년 상담','학교, 친구, 가족 사이의 일을 아이의 속도에 맞춰 듣습니다.','<p>학교, 친구, 가족 사이의 일을 아이의 속도에 맞춰 듣습니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-4','종합 심리검사','정서와 성격, 인지 기능을 살피고 결과를 말로 풀어 드립니다.','<p>정서와 성격, 인지 기능을 살피고 결과를 말로 풀어 드립니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-5','화상 상담','멀리 계시거나 나오기 어려운 날에 같은 상담사와 이어 갑니다.','<p>멀리 계시거나 나오기 어려운 날에 같은 상담사와 이어 갑니다.</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('areas-1','areas-time','50분'),
 ('areas-1','areas-price','90,000원'),
 ('areas-2','areas-time','80분'),
 ('areas-2','areas-price','150,000원'),
 ('areas-3','areas-time','50분'),
 ('areas-3','areas-price','90,000원'),
 ('areas-4','areas-time','3시간'),
 ('areas-4','areas-price','350,000원'),
 ('areas-5','areas-time','50분'),
 ('areas-5','areas-price','80,000원'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='areas' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('people','상담사','제목은 이름, 요약은 소개이며 자격과 상담하는 날이 함께 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('people-license','people','license','자격','text',1,'[]','','임상심리전문가',0,unixepoch()*1000,unixepoch()*1000),
 ('people-days','people','days','상담하는 날','text',0,'[]','','월, 수, 금',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('people','people-1','윤서정','오래 참아 온 분들의 이야기를 듣습니다. 침묵이 길어져도 재촉하지 않습니다.','<p>오래 참아 온 분들의 이야기를 듣습니다. 침묵이 길어져도 재촉하지 않습니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('people','people-2','한도윤','부부와 가족을 만납니다. 말보다 말투가 먼저 닿는 순간을 함께 찾습니다.','<p>부부와 가족을 만납니다. 말보다 말투가 먼저 닿는 순간을 함께 찾습니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('people','people-3','이지안','청소년과 이십 대를 주로 만납니다. 그림이나 글로 시작해도 좋습니다.','<p>청소년과 이십 대를 주로 만납니다. 그림이나 글로 시작해도 좋습니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('people-1','people-license','임상심리전문가'),
 ('people-1','people-days','월, 화, 목'),
 ('people-2','people-license','상담심리사 1급'),
 ('people-2','people-days','수, 금, 토'),
 ('people-3','people-license','청소년상담사 1급'),
 ('people-3','people-days','화, 목, 토'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='people' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('steps','첫 상담까지','제목과 요약이 순서대로 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('steps','steps-1','신청을 남깁니다','이름 대신 별명을 적으셔도 됩니다.','<p>이름 대신 별명을 적으셔도 됩니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('steps','steps-2','하루 안에 연락드립니다','원하신 방법으로 연락드리고, 상담사와 시각을 정합니다.','<p>원하신 방법으로 연락드리고, 상담사와 시각을 정합니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('steps','steps-3','첫 상담을 합니다','무엇이 힘든지 듣고, 어떻게 이어 갈지 함께 정합니다.','<p>무엇이 힘든지 듣고, 어떻게 이어 갈지 함께 정합니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('steps','steps-4','이어 갈지 정합니다','한 번으로 끝내셔도 됩니다. 결정은 돌아가서 하셔도 됩니다.','<p>한 번으로 끝내셔도 됩니다. 결정은 돌아가서 하셔도 됩니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('secrets','비밀 보장','제목은 질문, 요약은 답입니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('secrets','secrets-1','상담받은 기록이 남나요?','상담센터의 기록은 건강보험 기록과 관련이 없습니다. 센터 안에서만 보관하고 정한 기간이 지나면 폐기합니다.','<p>상담센터의 기록은 건강보험 기록과 관련이 없습니다. 센터 안에서만 보관하고 정한 기간이 지나면 폐기합니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('secrets','secrets-2','가족이 물어보면 알려 주나요?','알려 드리지 않습니다. 배우자나 부모님이 물으셔도 상담을 받는지조차 확인해 드리지 않습니다.','<p>알려 드리지 않습니다. 배우자나 부모님이 물으셔도 상담을 받는지조차 확인해 드리지 않습니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('secrets','secrets-3','비밀을 지키지 못할 때도 있나요?','본인이나 다른 사람의 생명이 위험할 때, 법에서 정한 때에는 필요한 곳에 알립니다. 첫 상담에서 먼저 설명해 드립니다.','<p>본인이나 다른 사람의 생명이 위험할 때, 법에서 정한 때에는 필요한 곳에 알립니다. 첫 상담에서 먼저 설명해 드립니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO forms(id,slug,title,description,kind,fields_json,consent_text,enabled,created_at,updated_at) VALUES('consultation','consultation','상담 신청','남겨 주시면 하루 안에 원하신 방법으로 연락드립니다.','consultation','[{"key":"name","label":"이름 또는 별명","type":"text","required":true},{"key":"phone","label":"연락처","type":"tel","required":true},{"key":"reach","label":"연락받을 방법","type":"select","required":true,"options":["문자","전화"]},{"key":"area","label":"어떤 상담을 원하시나요","type":"select","required":true,"options":["개인 상담","부부·커플 상담","청소년 상담","종합 심리검사","아직 모르겠어요"]},{"key":"place","label":"만나는 방법","type":"select","required":true,"options":["센터에서","화상으로"]},{"key":"half","label":"편한 시간","type":"select","required":true,"options":["평일 낮","평일 저녁","토요일"]},{"key":"message","label":"미리 전하고 싶은 말","type":"textarea","required":false}]','이름과 연락처, 상담 분야를 포함한 신청 내용을 상담 예약 안내에 사용하는 데 동의합니다.',1,unixepoch()*1000,unixepoch()*1000);
