/* Nội dung các trò chơi kỹ năng, theo từng unit. Cách chơi ở js/play.js.
   Lời thoại: ['A','…'] đọc bằng giọng máy; {at:[giây đầu, giây cuối]} là đoạn cắt từ audio gốc của unit. */
window.EX_PLAY = {
'PRE-L1':{ order:{t:'Quầy lễ tân câu lạc bộ', ex:'Khách gọi tới liên tục và rất hay đổi ý. Em chốt phiếu đúng ý cuối cùng của khách.', r:[
 {l:[['A','Hello, can I book a badminton court for Tuesday evening?'],['B',"Tuesday's full, I'm afraid. There's one free on Wednesday or Thursday."],['A',"Let's say Thursday, then. At six. No, hold on, I finish work at six, so make it half past seven."],['A','And can I hire two rackets? Oh, my friend has one, so just one, please.']],
  s:[['Ngày',['📅 Tuesday','📅 Wednesday','📅 Thursday'],2,"Tuesday's full… Let's say Thursday, then."],['Giờ',['🕕 6.00','🕡 6.30','🕢 7.30'],2,'I finish work at six, so make it half past seven.'],['Vợt thuê',['🏸 1 racket','🏸 2 rackets','🚫 none'],0,'My friend has one, so just one, please.']]},
 {l:[['A',"I'd like tickets for the Underground exhibition, please. Two adults and two children. Oh, wait, my sister's not coming now, so that's one adult and two children."],['A',"We wanted to come on the thirteenth, but you're closed on Mondays, aren't you? The day before, then."],['B','Would you like a map or an audio guide? The guide is free.'],['A',"In that case, the guide, please. I've got a map on my phone."]],
  s:[['Vé',['🎟️ 2 adults, 2 children','🎟️ 1 adult, 2 children','🎟️ 2 adults, 1 child'],1,"My sister's not coming now, so that's one adult and two children."],['Ngày',['📅 12th','📅 13th','📅 14th'],0,"You're closed on Mondays… The day before, then."],['Đưa thêm',['🗺️ map','🎧 audio guide','🗺️🎧 both'],1,"The guide, please. I've got a map on my phone."]]},
 {l:[['A',"I'd like to join the club. My name's Hannah Reid. That's R, E, I, D, not double E."],['A',"My number is double seven oh, three six four. Sorry, four six four."],['B','Would you like to pay monthly?'],['A','I was going to, but the yearly one works out cheaper, so I\'ll take that.']],
  s:[['Họ',['✍️ Reed','✍️ Reid','✍️ Read'],1,"That's R, E, I, D, not double E."],['Số điện thoại',['📞 770 364','📞 770 446','📞 770 464'],2,'Three six four. Sorry, four six four.'],['Gói',['💳 monthly','💳 yearly','💳 day pass'],1,'The yearly one works out cheaper.']]},
 {l:[['A',"Two coffees, please. Actually, it's too hot for coffee. Could we have two lemonades instead?"],['A','And a cheese sandwich.'],['B',"I'm sorry, we've just sold the last one. The egg ones are very good."],['A',"Egg's fine. We'll sit outside. Oh, is that rain? Maybe not."]],
  s:[['Đồ uống',['☕ coffee','🍋 lemonade','🫖 tea'],1,"It's too hot for coffee. Could we have two lemonades instead?"],['Bánh kẹp',['🧀 cheese','🍗 chicken','🥚 egg'],2,"We've just sold the last one… Egg's fine."],['Chỗ ngồi',['🏠 inside','⛱️ outside','🛍️ take away'],0,'Oh, is that rain? Maybe not.']]},
 {l:[['A',"I'd like to sign my son up for swimming. He's eight, but he'll be nine on Friday."],['B','Then he can still join the under-nines this week.'],['A','Lovely. Saturdays would be perfect.'],['B','That class starts at seven in the morning.'],['A','Oh, no. What about Sunday?'],['B',"Sunday's at ten."],['A','Much better. Does he need a towel?'],['B','We have towels, but he must bring goggles.']],
  s:[['Lớp',['🏊 under 7','🏊 under 9','🏊 under 12'],1,'He can still join the under-nines.'],['Ngày học',['📅 Friday','📅 Saturday','📅 Sunday'],2,"What about Sunday?… Much better."],['Mang theo',['🧖 towel','🥽 goggles','🧢 cap'],1,'We have towels, but he must bring goggles.']]}
]}},
'PRE-L2':{ catch:{t:'Trạm thu ý', r:[
 {t:'Is laughter good medicine?', au:'audio/goc/L2.mp3', l:[
  [{at:[8.52,17.92]},[['We learn self-control as small children',1],['Losing control feels comfortable',0]]],
  [{at:[17.92,24.76]},[['Losing control can do us good',1],['We should never lose control',0]]],
  [{at:[24.76,32.73]},[['Emotions are kept only in the mind',0],['Emotions may live in the body',1]]],
  [{at:[32.73,43.05]},[['Laughing is a safe way to let feelings out',1],['Laughing frightens the person who laughs',0]]],
  [{at:[43.05,49.7]},[['Laughing stops people from crying',0],['Laughing can lead to crying',1]]],
  [{at:[78.57,86.05]},[['Experts used to think laughter hides pain',1],['Experts have always trusted laughter',0]]],
  [{at:[103.9,114.1]},[['Laughing makes the problem disappear',0],['Laughing changes how we see the problem',1]]]],
  f:['Laughter helps people let feelings out and cope','Adults should learn to stop laughing','Doctors know the best jokes']},
 {t:'Why we forget names', l:[
  [['A',"When we meet someone new, we're usually busy thinking about what to say next."],[['We are thinking about our own words',1],['We listen carefully to the name',0]]],
  [['A','So the name goes in one ear and out of the other.'],[['The name is soon lost',1],['The name is too long to say',0]]],
  [['A',"A job is different. If someone's a baker, you can picture the bread."],[['Bakers have easy names',0],['A job gives you a picture',1]]],
  [['A','Repeating the name aloud helps, but only if you do it within a few seconds.'],[['Say the name again at once',1],['Say the name again the next day',0]]],
  [['A',"Writing it down isn't much use if you never look at it again."],[['Writing it down is always enough',0],['Notes have to be read again',1]]],
  [['A','And being tired makes all of this worse.'],[['Tiredness hurts your memory',1],['Tired people listen better',0]]]],
  f:['Names are lost because we hardly pay attention to them','Bakers have the best memory','Everybody should write names down']}
 ]},
 domino:{t:'Domino chuyện cảm xúc', r:[
 {s:'😐 Leo never showed his feelings at work.', c:['😣 So, little by little, stress built up inside him.','🤕 All that stress began to give him headaches.','🩺 They got so bad that he went to see a doctor.','🎭 Instead of giving him pills, the doctor sent him to a laughter class.','😂 After a month of laughing there every week, he felt fine again.'], d:['🗣️ Because he told everyone how he felt, nobody worried about him.','🦷 With the bad tooth gone, he could finally eat again.']},
 {s:'🎉 Mai met ten new people at a party.', c:['🗣️ She was so busy talking that she missed most of their names.','🌅 The next morning, one of them, a baker, called out to her in the street.','🍞 Mai remembered the bread, but not the name.','🙈 Too embarrassed to ask, she just said "Hello, my friend."','😄 The baker laughed and admitted that she had forgotten Mai\'s name too.'], d:['🧍 As nobody else had come, she went home early.','🕘 That is why she arrived at the party late.']}
 ]}},
'PRE-L3':{ walk:{t:'Người đưa hàng', r:[
 {m:'fern', t:'Fernhill Farm', a:'E', g:[
  {p:['E','C','W'], l:['Go straight up from the entrance to the crossroads, then turn left.','The first building you come to is the farm shop. Leave the eggs there.'], i:'🥚', n:'farm shop', k:'🛍️'},
  {p:['W','C','T'], l:["Now go back to the crossroads and carry straight on. You'll see the café in front of you.","Don't go as far as the car park."], i:'🥛', n:'café', k:'☕'},
  {p:['T','S','B'], l:['From the café, head north to the stables.','Then keep going up the path until you reach the old barn, in the north-east corner of the farm.'], i:'🌾', n:'old barn', k:'🏚️'},
  {p:['B','N','H'], l:['From the barn, walk west, past the top of the pond.','Keep going in the same direction until you get to the beehives.'], i:'🧤', n:'beehives', k:'🐝'},
  {p:['H','N','L','P','C'], l:['Go back the way you came as far as the pond.','Then take the path along its western side and walk down to the crossroads.'], i:'🍯', n:'crossroads', k:'🪧'},
  {p:['C','E'], l:['The way out is due south. You are nearly home.'], i:'🧺', n:'entrance', k:'🏁'}]},
 {m:'farley', t:'Farley House', a:'K', au:'audio/goc/L3.mp3', g:[
  {p:['K','S'], l:[{at:[8.52,14.68],t:"There's an excellent farm shop in the grounds, where our visitors can buy local produce."},{at:[14.68,19.96],t:"It's in the old stables, which is the first building you come to."}], i:'🥕', n:'farm shop', k:'🛍️'},
  {p:['S','K','A','W','F'], l:['Come back out to the car park.',{at:[76.02,83.31],t:'Take the path from the car park and go past the western sides of the stables and the house.'},'Stop when you come to the fork.'], i:'💌', n:'fork', k:'🪧'},
  {p:['F','T'], l:[{at:[83.31,88.39],t:'Then, when the path forks, take the right-hand path.'},{at:[88.39,93.99],t:'Go up there with the woods on your left, and the temple is right at the end.'}], i:'🕯️', n:'temple', k:'🏛️'},
  {p:['T','F','D'], l:['Come back down to the fork and turn left.','Walk behind the house until you reach the disabled entry, on its northern side.'], i:'📦', n:'disabled entry', k:'♿'},
  {p:['D','G'], l:['Carry on in the same direction, away from the woods.',{at:[54.14,59.26],t:'The kitchen gardens are rectangular and surrounded by a wall.'},{at:[59.26,64.14],t:"They're to the north-east of the house, quite near the smaller lake."}], i:'🌱', n:'kitchen gardens', k:'🥬'},
  {p:['G','Q','R','K'], l:['To get back, take the path that runs south, with the larger lake on your left.','Keep the house and the stables on your right, all the way down to the car park.'], i:'🧺', n:'car park', k:'🏁'}]}
 ]}},
'PRE-L4':{ domino:{t:'Domino chuyện loài chim', r:[
 {s:"🏝️ There were no hunters on the dodo's island.", c:['🐣 So the birds could nest on the ground in safety.','🪶 As they never had to escape, they slowly lost the ability to fly.','⛵ Then settlers arrived, looking for land to farm.','🪓 To make room for their fields, they cut down the forest.','🦤 With nowhere left to nest, the dodo died out.'], d:['🦅 That is why the dodos flew to another island.','🌳 In order to hide, they built nests in tall trees.']},
 {s:'🏠 Swifts used to nest under the roofs of old houses.', c:['🔨 Then people began to repair those roofs.','🕳️ The repairs closed the small gaps the birds went in by.','📉 Having nowhere to lay their eggs, the swifts became rarer every year.','🧱 To help them, an engineer designed a brick with a hole in it.','🐦 Now new houses are built with these bricks, and the birds are coming back.'], d:['🪜 Thanks to these repairs, the gaps became even bigger.','🏚️ Because the old gaps are still open, nobody needs the bricks.']}
 ]}},
'PRE-L5':{ order:{t:'Phòng quy hoạch thị trấn', ex:'Người của hội đồng đọc kế hoạch, có chỗ đã bị bác hoặc thay đổi. Em đặt đúng thứ sẽ được làm thật lên bản đồ.', town:1, r:[
 {l:[['A','There was a plan for a multi-storey car park next to the station, but that was refused. Instead, the old car park will be made bigger.'],['A',"People thought we'd knock the theatre down. In fact, it's being repaired, and it'll open again in spring."],['A',"As for the riverside, we looked at flats and at a hotel. In the end we chose neither: it'll stay a park."]],
  s:[['Cạnh nhà ga',['🏢 multi-storey car park','🅿️ bigger car park','🚌 bus station'],1,'That was refused. Instead, the old car park will be made bigger.'],['Nhà hát cũ',['🧨 knocked down','🛍️ turned into shops','🎭 repaired'],2,"In fact, it's being repaired."],['Bờ sông',['🏘️ flats','🏨 hotel','🌳 park'],2,"We chose neither: it'll stay a park."]]},
 {l:[['A','The High Street will be closed to cars, though buses will still be allowed.'],['A',"The new school was meant to open this September, but it won't be ready until January."],['A','And the market is moving. Not to the station, as the paper said, but to the square behind the library.']],
  s:[['High Street',['🚗 cars and buses','🚌 buses only','🚶 no vehicles'],1,'Closed to cars, though buses will still be allowed.'],['Trường mới mở',['📅 September','📅 January','📅 March'],1,"It won't be ready until January."],['Chợ',['🚉 by the station','📚 behind the library','🛣️ on the High Street'],1,'Not to the station… but to the square behind the library.']]},
 {l:[['A',"We promised a cycle path along the canal. There isn't enough room, so it'll follow the old railway line instead."],['A',"The footbridge isn't being replaced. It only needs painting."],['A',"Bus fares will go up, but not for students, who'll go on paying one pound."]],
  s:[['Đường xe đạp',['🛶 along the canal','🛤️ along the old railway','🛣️ along the main road'],1,"There isn't enough room, so it'll follow the old railway line."],['Cầu đi bộ',['🏗️ new bridge','🎨 painted','🚫 removed'],1,"It isn't being replaced. It only needs painting."],['Vé cho học sinh',['🎫 £1','🎫 £2','🎫 free'],0,"Not for students, who'll go on paying one pound."]]},
 {l:[['A',"A second runway for the airport? No. What it's getting is a longer one."],['A','The rail link will open first, and the shops will follow a year later.'],['A',"Night flights won't stop completely, but there will be half as many."]],
  s:[['Sân bay',['🛬 second runway','📏 longer runway','🏢 new terminal'],1,"What it's getting is a longer one."],['Mở trước',['🚆 rail link','🛍️ shops','🏨 hotel'],0,'The rail link will open first.'],['Bay đêm',['🌙 none','🌗 half as many','🌕 the same'],1,"They won't stop completely, but there will be half as many."]]},
 {l:[['A',"The hospital was going to close its old wing. After hundreds of letters, it's been saved."],['A','The bus stop outside will move, though only to the other side of the road.'],['A',"And the trees? We'd planned to cut down ten. We now need to lose just two."]],
  s:[['Khu nhà cũ',['🚪 closed','🏥 kept','💰 sold'],1,"After hundreds of letters, it's been saved."],['Trạm xe buýt',['📍 same place','↔️ across the road','🚉 by the station'],1,'Only to the other side of the road.'],['Số cây bị chặt',['🌳 0','🪓 2','🪓 10'],1,'We now need to lose just two.']]}
 ]}},
'PRE-L6':{ lab:{t:'Xưởng nghệ nhân', r:[
 {g:'Sơn đất son', p:'🎨', au:'audio/goc/L6.mp3', l:[{at:[93.88,98.04],t:'First the appropriate rocks had to be found and collected.'},{at:[98.03,106.84],t:'Then the rock had to be broken up and ground into a powder, and that had to be mixed with some sort of fluid to bind it into paint.'},{at:[106.84,114.29],t:'But in the past Aboriginal people used things like tree sap or something similar like bush honey.'}],
  s:[['🪨','Collect the rocks','Chưa có đá mà đã làm: máy quay không, chỉ ra một đám bụi.','💨'],['🔨','Break up the rock','Tảng đá to quá, kẹt cứng trong cối. Cối nứt đôi!','🪨'],['🥣','Grind it into a powder','Nhựa cây dính vào đá cục: ra một cục kẹo đá, không phải sơn.','🍬'],['🍯','Mix it with tree sap','Bột khô bay hết khi vừa quệt lên tường.','💨'],['🖌️','Paint the cave wall','','']],
  d:[['🔥','Heat the rock in a fire','Không ai bảo nung cả. Đá nóng quá, nổ tung!','💥',1]]},
 {g:'Vải nhuộm hoa văn', p:'👕', l:["Wash the cotton first, because any dirt will stop the colour from holding.",'Before it goes into the dye, tie it tightly with string. The parts under the string will stay white.','Leave it in the blue dye for an hour, and then hang it in the sun.',"Whatever you do, don't untie it until it's completely dry."],
  s:[['🧼','Wash the cotton','Vải còn bẩn nên màu loang lổ như giẻ lau.','🧽'],['🪢','Tie it with string','Không buộc dây nên cả tấm xanh một màu, chẳng có hoa văn nào.','🟦'],['🫙','Put it in the blue dye','Vải chưa nhuộm: phơi lên vẫn trắng tinh.','⬜'],['☀️','Hang it in the sun','Tháo dây khi còn ướt: màu chảy lem hết hoa văn.','🌧️'],['✂️','Untie the string','','']],
  d:[['🧊','Put it in the freezer','Tấm vải đông thành tấm ván!','🧊']]},
 {g:'Bình gốm hai màu', p:'🏺', l:['Shape the clay into a pot.',"Don't put it straight into the oven. If there's any water left inside, it will explode, so let it dry for a week.",'You can only paint it after the first firing.','Then it goes back into the oven for a second time, to fix the colours.'],
  s:[['🖐️','Shape the clay','Chưa nặn gì: trong lò chỉ có một cục đất.','🟤'],['🌬️','Let it dry for a week','Đất còn ướt mà vào lò: BÙM! Bình nổ tan tành.','💥',1],['🔥','Fire it once','Sơn lên đất sống: màu ngấm hết, bình mềm nhũn.','🫠'],['🖌️','Paint it','Nung hai lần liền mà chưa sơn: bình nâu trơn.','🟫'],['♨️','Fire it again','','']],
  d:[['💦','Wash it with cold water','Đất gặp nước lạnh thì tan thành bùn.','💩']]}
 ]},
 catch:{t:'Trạm thu ý', r:[
 {t:'Aboriginal art', au:'audio/goc/L6.mp3', l:[
  [{at:[6.56,16.33]},[['Some pictures were drawn in sand',1],['There are only paintings on rock',0]]],
  [{at:[22.01,36.26]},[['Outside paintings last longer',0],['Caves protect the paintings',1]]],
  [{at:[36.26,46.66]},[['Small dots are used to show symbols',1],['Dots are used to hide mistakes',0]]],
  [{at:[46.66,53.7]},[['Some signs are animal tracks',1],['Every sign is a person',0]]],
  [{at:[53.7,66.07]},[['The stories were written in books',0],['The art told stories to the young',1]]],
  [{at:[69.43,78.79]},[['Ochre is easy to find in Australia',1],['Ochre has to be brought from abroad',0]]],
  [{at:[78.79,89.83]},[['Ochre is always red',0],['Ochre comes in many colours',1]]]],
  f:['How and why Aboriginal people made their art','How to sell a painting','Why caves are dangerous']},
 {t:'Festival masks', l:[
  [['A','The masks are carved from a single piece of wood.'],[['One piece of wood is used',1],['Several pieces are joined together',0]]],
  [['A','Each family has its own pattern, so you can tell who made it.'],[['All the families share one pattern',0],['The pattern shows whose mask it is',1]]],
  [['A','They look heavy, but a child could lift one.'],[['The masks are light',1],['Children may not touch the masks',0]]],
  [['A','The red paint is added last, just before the dancing starts.'],[['Red is the first colour',0],['Red goes on at the end',1]]],
  [['A','After the festival most masks are burnt. Only the oldest are kept.'],[['Few masks are kept',1],['Every mask goes to a museum',0]]]],
  f:['How festival masks are made and used','Why children like dancing','How to choose good wood']}
 ]}},
'PRE-L7':{ lab:{t:'Xưởng làm tin', r:[
 {g:'Bản tin truyền hình', p:'📺', l:['Start with the five Ws: who, what, when, where and why.',"Don't turn the camera on until you've put together a script.",'The report opens with the reporter talking to the camera.','The first interview is with a witness. The second should be with someone who sees things differently.','Finally, the reporter comes back to round up the story.'],
  s:[['❓','Find the five Ws','Chưa có thông tin nào: phóng viên cầm tờ giấy trắng.','📄'],['📝','Write a script','Máy quay chạy mà không có kịch bản: phóng viên đứng ú ớ.','😶'],['🎤','The reporter opens the story','Khán giả chẳng hiểu người đang nói là ai, chuyện gì.','🤷'],['👀','Interview a witness','Chưa có nhân chứng mà đã cãi nhau: khán giả tắt tivi.','📴'],['🙅','Interview someone who disagrees','Chỉ có một phía: đài bị gọi điện mắng vì thiên vị.','☎️'],['👋','The reporter rounds up the story','','']],
  d:[['🎸','Add very loud music','Nhạc to quá, không ai nghe thấy gì. Loa nổ!','💥',1]]},
 {g:'Trang nhất tờ báo', p:'📰', l:['A reader rings with a tip.','However exciting it sounds, check it with a second source before you do anything else.','Then send out the photographer.','Write the story, but leave the headline until the story is finished.','Only after that does the paper go to print.'],
  s:[['☎️','Take the call','Chưa có tin gì: trang nhất trống trơn.','⬜'],['🔎','Check it with a second source','Tin chưa kiểm chứng: hoá ra là tin giả, toà soạn phải xin lỗi.','🙇'],['📷','Send the photographer','Bài đã có mà không có ảnh: trang nhất toàn chữ.','🧱'],['✍️','Write the story','Tít giật gân nhưng bên dưới chẳng có bài.','😵'],['🅰️','Write the headline','Báo in ra không có tít: chẳng ai mua.','🗑️'],['🖨️','Print the paper','','']],
  d:[['📲','Post it online at once','Đăng vội: cả làng chạy đi xem cá mập không có thật.','🦈']]}
 ]},
 domino:{t:'Domino hậu trường tin tức', r:[
 {s:'🎥 A reporter made a film about a new factory.', c:["🗣️ The only person who spoke in it was the factory's owner.",'😠 So viewers complained that they had heard just one side.','☎️ To answer them, the editor rang a family living next door.','🏭 They said the noise kept them awake every night.','⚖️ With their view included, the second film was called fair.'], d:['🏆 As a result, the first film won a prize for balance.','🔇 Because there was no sound, nobody heard the owner.']},
 {s:'📱 Somebody posted a photo of a shark in the city river.', c:['📰 A newspaper printed it without checking.','🏃 After seeing the paper, hundreds of people rushed to the river.','🔍 One of them noticed that the bridge in the photo was in another country.','😬 That meant the picture was a fake.','🙏 The next day, the paper had to say sorry on its front page.'], d:['😴 As nobody had posted the photo, the editor had nothing to print.','🏠 Instead of running there, they all stayed at home.']}
 ]}},
'PRE-L8':{ order:{t:'Chợ nông sản', ex:'Khách ở chợ vừa mua vừa đổi ý. Em lấy đúng thứ khách chốt cuối cùng.', r:[
 {l:[['A',"I'd like six kilos of potatoes. Hmm, how big are they? Oh, then four will do."],['A',"Are the carrots sprayed? They are? I'll leave those, then, and take the organic beans."],['A',"Don't bother delivering. My van's outside."]],
  s:[['Khoai tây',['🥔 4 kg','🥔 6 kg','🥔 10 kg'],0,'Oh, then four will do.'],['Rau',['🥕 carrots','🫘 beans','🧅 onions'],1,"I'll leave those, then, and take the organic beans."],['Giao hàng',['🚚 deliver it','🚐 take it now','📅 come tomorrow'],1,"Don't bother delivering. My van's outside."]]},
 {l:[['B',"We need a new irrigation system. The one that runs on petrol is cheaper, but I'd rather pay more now and use the sun."],['B',"Not for the top field, that's never dry. It's the one by the road that needs water."],['B',"Could you begin on Monday? Ah, the sheep are still in there until Wednesday. Thursday, then."]],
  s:[['Máy tưới',['⛽ petrol','☀️ solar','🌬️ wind'],1,"I'd rather pay more now and use the sun."],['Ruộng',['⛰️ top field','🛣️ by the road','🏞️ by the river'],1,"It's the one by the road that needs water."],['Bắt đầu',['📅 Monday','📅 Wednesday','📅 Thursday'],2,'The sheep are still in there until Wednesday. Thursday, then.']]},
 {l:[['A',"I came for two goats, but our garden's too small, really. Just one, please."],['A','The brown one is lovely. Does it bite? It does? The white one, then.'],['A',"Grass isn't enough, is it? I'll need a bag of hay too. No, make that two."]],
  s:[['Số dê',['🐐 1','🐐 2','🐐 3'],0,"Our garden's too small, really. Just one, please."],['Màu',['🟤 brown','⚪ white','⚫ black'],1,'Does it bite? It does? The white one, then.'],['Cỏ khô',['🌾 1 bag','🌾 2 bags','🚫 none'],1,'No, make that two.']]},
 {l:[['B',"I'm looking for summer work. Fruit picking sounded fun until I heard it starts at five in the morning. I'd sooner drive the tractor."],['B',"I can't start in June because of my exams. July's fine."],['B','A room on the farm? Thanks, but I live ten minutes away.']],
  s:[['Việc',['🍓 fruit picking','🚜 driving the tractor','🛍️ farm shop'],1,"I'd sooner drive the tractor."],['Bắt đầu',['📅 June','📅 July','📅 August'],1,"I can't start in June… July's fine."],['Chỗ ở',['🛏️ a room','🏠 not needed','⛺ a tent'],1,'Thanks, but I live ten minutes away.']]},
 {l:[['A',"Wheat did badly last year, so I'm trying sunflowers this time."],['A','Manure I get free from next door, but I could do with some fencing.'],['A',"I'll pay by card. Oh, your machine's broken? Cash, then."]],
  s:[['Hạt giống',['🌾 wheat','🌻 sunflowers','🍚 rice'],1,"Wheat did badly last year, so I'm trying sunflowers."],['Mua thêm',['💩 manure','🚧 fencing','💩🚧 both'],1,'Manure I get free… I could do with some fencing.'],['Trả tiền',['💳 card','💵 cash','🗓️ later'],1,"Your machine's broken? Cash, then."]]}
 ]},
 train:{t:'Ga cảm xúc', q:'Người nói nghĩ gì về lời mời làm việc ở nông trại?', a:1, b:['😍 Rất thích','🤔 Còn lưỡng lự','🙅 Không muốn'], r:[
  [['A',"Now you're talking! When can I start?"],0,'"Now you\'re talking" là khen ý vừa nghe.'],
  [['B','Mm, I suppose I could give it a try.'],1,'"I suppose" cho thấy chưa hào hứng.'],
  [['A',"I'd rather not, if it's all the same to you."],2,'"I\'d rather not" là lời từ chối lịch sự.'],
  [['B',"Farm work? It's really not my cup of tea."],2,'"not my cup of tea" là không hợp, không thích.'],
  [['A',"I couldn't ask for anything better."],0,'"couldn\'t … better" nghĩa là tốt nhất rồi.'],
  [['B',"Well, it has its good points. I'd need to see the pay first."],1,'Có khen, nhưng còn chờ xem lương.'],
  [['A',"I'd jump at the chance!"],0,'"jump at the chance" là chộp ngay cơ hội.'],
  [['B',"I'm in two minds about it, to be honest."],1,'"in two minds" là phân vân.'],
  [['A',"Thanks, but I've got enough on my plate."],2,'"enough on my plate" là đang quá nhiều việc.'],
  [['B',"Five in the morning? You won't catch me doing that!"],2,'"You won\'t catch me…" là không đời nào.']]}},
'PRE-L9':{ order:{t:'Văn phòng bận rộn', ex:'Điện thoại reo không ngừng, ai cũng đổi ý phút chót. Em ghi lại quyết định cuối cùng.', r:[
 {l:[['A','Morning! Twenty rolls for the office, please. Wait, half the team is working from home today. Ten will be plenty.'],['A','White ones? They went hard last time. Brown, please.'],['A',"Put it on the company account. Actually, no, I'll pay now and claim it back."]],
  s:[['Số bánh',['🥖 10','🥖 20','🥖 30'],0,'Ten will be plenty.'],['Loại',['⚪ white','🟤 brown','🔀 mixed'],1,'They went hard last time. Brown, please.'],['Trả tiền',['🏢 company account','💵 pay now','🗓️ next month'],1,"Actually, no, I'll pay now."]]},
 {l:[['B','We asked the bank for fifty thousand and were offered thirty. We took it.'],['B',"I wanted to spend it on a van, but the ovens can't wait."],['B','They suggested paying it back in three years. That was too tight, so we agreed on five.']],
  s:[['Số tiền vay',['💷 £30,000','💷 £50,000','💷 £80,000'],0,'We asked for fifty and were offered thirty. We took it.'],['Dùng để mua',['🚐 a van','🔥 ovens','🪧 a sign'],1,"The ovens can't wait."],['Trả trong',['📆 3 years','📆 5 years','📆 10 years'],1,'That was too tight, so we agreed on five.']]},
 {l:[['A',"Should we advertise on the radio? It costs a fortune. Let's stick to social media."],['A','The price stays at two pounds, whatever our rivals do.'],['A',"And the sale can't start on Monday. The leaflets won't be printed until Friday, so we'll begin then."]],
  s:[['Quảng cáo',['📻 radio','📱 social media','🗞️ newspaper'],1,"It costs a fortune. Let's stick to social media."],['Giá',['🏷️ £2','🏷️ £2.50','🏷️ £3'],0,'The price stays at two pounds.'],['Bắt đầu giảm giá',['📅 Monday','📅 Wednesday','📅 Friday'],2,"The leaflets won't be printed until Friday, so we'll begin then."]]},
 {l:[['B',"The meeting's at two. Sorry, that's London time, so it's three for us."],['B',"Room five is being painted, so we're next door in six."],['B','Bring the sales figures. Never mind the staff list. Hannah has it.']],
  s:[['Giờ họp',['🕑 2.00','🕒 3.00','🕓 4.00'],1,"That's London time, so it's three for us."],['Phòng',['🚪 5','🚪 6','🚪 7'],1,"Room five is being painted, so we're next door in six."],['Mang theo',['📊 sales figures','📋 staff list','📊📋 both'],0,'Never mind the staff list. Hannah has it.']]},
 {l:[['A',"Tell the students they'll be interviewed one at a time. I know they asked for a group."],['A',"Twenty minutes each, not thirty, or we'll be here all night."],['A',"The winner gets a job for the summer. We can't promise anything after that."]],
  s:[['Phỏng vấn',['👤 one at a time','👥 in pairs','👨‍👩‍👧‍👦 as a group'],0,"One at a time. I know they asked for a group."],['Mỗi người',['⏱️ 20 minutes','⏱️ 30 minutes','⏱️ 40 minutes'],0,'Twenty minutes each, not thirty.'],['Phần thưởng',['☀️ a summer job','🏢 a permanent job','💰 money'],0,"We can't promise anything after that."]]}
 ]},
 train:{t:'Ga ý kiến', q:'Đối tác có đồng ý với đề nghị của em không?', a:1, b:['👍 Đồng ý','🤏 Đồng ý một phần','👎 Phản đối'], r:[
  [['A',"You've got a point there, but what about the cost?"],1,'Công nhận trước, rồi "but" nêu điều còn lo.'],
  [['B',"I couldn't agree more."],0,'"couldn\'t agree more" là đồng ý hoàn toàn.'],
  [['A',"That's all very well, but it simply won't work."],2,'"That\'s all very well, but…" mở đầu lời phản đối.'],
  [['B','Up to a point, yes.'],1,'"Up to a point" là chỉ đến mức nào đó.'],
  [['A',"I'm afraid I don't see it that way."],2,'Phản đối lịch sự.'],
  [['B',"That's exactly what I've been saying for years."],0,'Trùng với ý họ vẫn nói.'],
  [['A','Fair enough, as long as we keep the old price.'],1,'"as long as" là đồng ý có điều kiện.'],
  [['B','With respect, we tried that last year and lost a fortune.'],2,'"With respect" thường báo trước lời phản đối.'],
  [['A',"I've no objection to that."],0,'Không phản đối, tức là đồng ý.'],
  [['B','Raise the price? You must be joking.'],2,'"You must be joking" là không thể chấp nhận.']]}},
'PRE-L10':{ catch:{t:'Trạm thu ý', r:[
 {t:'Stargazing for beginners', au:'audio/goc/L10.mp3', l:[
  [{at:[0,7.2]},[['Amateurs know a lot about space',1],['Amateurs need years of training',0]]],
  [{at:[7.2,17.79]},[['They miss most new objects',0],['They notice changes in brightness',1]]],
  [{at:[28.7,33.35]},[['They can measure accurately',1],['They only guess the distances',0]]],
  [{at:[43.59,62.83]},[['A comet is made of dust and ice',1],['A comet is a very large star',0],['They look out for exploding stars',1]]],
  [{at:[62.83,69.99]},[['They follow how stars develop',1],['They are interested only in planets',0]]],
  [{at:[82.33,91.21]},[['Amateurs soon get bored',0],['Amateurs are very patient',1]]],
  [{at:[101.53,110.42]},[['Professionals lack the time',1],['Professionals watch one object for years',0]]]],
  f:['Why amateur astronomers matter to science','How to choose a good telescope','Why professionals work at night']},
 {t:'Cleaning up space', l:[
  [['A','There are thousands of old satellites up there, and most of them no longer work.'],[['Most old satellites are dead',1],['Most old satellites still send signals',0]]],
  [['A','You might think a tiny screw is harmless. In fact, at that speed it can destroy a spaceship.'],[['Small pieces do no harm',0],['Small pieces are dangerous',1]]],
  [['A','One team has tested a net. Another is trying a giant magnet.'],[['Different methods are being tried',1],['The net has already failed',0]]],
  [['A',"The real problem isn't technology, though. It's who should pay."],[['Technology is the main problem',0],['Money is the main problem',1]]],
  [['A',"Until that's settled, the best thing we can do is stop adding to the mess."],[['We should leave less rubbish up there',1],['We should send up more satellites',0]]]],
  f:['Space rubbish is dangerous, and somebody has to pay to deal with it','Nets work better than magnets','Satellites are getting smaller']}
 ]},
 domino:{t:'Domino chuyện bầu trời', r:[
 {s:'🌌 Binh wanted to see a comet from the balcony.', c:['💡 But the city lights made the sky too bright.','🚌 So Binh took a bus to a village in the hills.','☁️ It was dark enough there, but clouds covered everything.','⏳ Instead of giving up, Binh waited until three in the morning.','☄️ At last the clouds moved away, and there it was.'], d:['🌃 Thanks to those lights, the sky was perfectly dark.','🏠 Therefore, Binh went home before it got dark.']},
 {s:'🛰️ An old satellite stopped working and was left in space.', c:['🎯 Since nobody could steer it any more, it hit another one.','💥 The crash broke them both into two thousand pieces.','🚀 Those pieces move so fast that they can damage a spaceship.','👀 That is why engineers now watch each of them from the ground.','↪️ When one comes too close, the space station simply moves out of its way.'], d:['🐌 Because the pieces move so slowly, they are easy to catch by hand.','✅ Although it was working perfectly, it was switched off.']}
 ]}},
'PRE-L11':{ lab:{t:'Xưởng làm khoá', r:[
 {g:'Ổ khoá số', p:'🔒', l:['Take the empty casing and put the spring in first.','The metal bar goes in next, so that it pushes down on the spring.','To stop the bar jumping out, fit the four pins into it.','The dials go on last, one over each pin.',"Don't set your code until all the dials are in place."],
  s:[['🌀','Put in the spring','Không có lò xo: khoá đóng rồi không bật ra được nữa.','🧱'],['➖','Slide in the metal bar','Lò xo chưa có gì đè lên: nó bật vèo lên trần nhà!','💥',1],['📌','Fit the four pins','Không có chốt giữ: thanh khoá phóng ra như tên lửa!','🚀',1],['🔢','Put on the dials','Chưa có đĩa số thì lấy gì mà cài mã.','❓'],['✅','Set your code','','']],
  d:[['🧴','Fill it with glue','Đổ keo vào: khoá dính cứng vĩnh viễn.','🫠']]},
 {g:'Mở khoá Ai Cập cổ', p:'🚪', l:['Push the big wooden key into the slot under the bolt.',"Don't turn it. Lift it, and the pins inside will rise.",'While the pins are up, pull the bolt back.','Only then will the door open.'],
  s:[['🗝️','Push the key into the slot','Chưa cho chìa vào mà đã kéo: cửa đứng im.','🧱'],['⬆️','Lift the key','Chốt vẫn còn cắm xuống: thanh gỗ không nhúc nhích.','🧱'],['↔️','Pull the bolt back','Thanh gỗ còn cài: em đâm sầm vào cửa.','🤕'],['🚪','Open the door','','']],
  d:[['🔄','Turn the key','Chìa gỗ mà xoay thì gãy đôi! Rắc!','💥',1]]}
 ]},
 domino:{t:'Domino lịch sử ổ khoá', r:[
 {s:'💰 Rich Egyptians needed to protect their valuables.', c:['🔐 So they invented a wooden lock with pins inside.','🏋️ It was strong, but the biggest ones weighed about thirty kilos.','🏠 Because of that weight, few ordinary homes could use one.','🔩 The Romans solved this by making a small lock with a steel spring.','🦹 Sadly, the spring was easier to break, and strong thieves soon found out.'], d:['🪶 As thirty kilos is so light, every child carried one.','🚫 As a result, the Romans stopped using doors.']},
 {s:"🚲 Lan's bicycle lock had a four-number code.", c:['0️⃣ To remember it easily, Lan left it at 0000.','🕵️ A thief tried that number first, and the lock opened.','🚶 So Lan had to walk home without a bike.','🛒 The next day, Lan bought another bike and a new lock.','🎲 This time, the code was one that nobody could guess.'], d:['🔑 Luckily, the thief had lost the key.','😌 As 0000 is so hard to guess, the bike was safe.']}
 ]}},
'PRE-R1':{ domino:{t:'Domino thay đổi và hậu quả', r:[
 {s:'🌊 A wall was built to keep the sea off the marsh.', c:['🏜️ Without the tides, the soil behind it dried out.','🌾 In this poor soil, crops grew worse every year.','🚜 Farmers who could no longer earn a living there moved away.','🧱 As nobody needed the dry land any more, a gap was cut in the wall.','🐦 The sea returned through it, and so did the wading birds.'], d:['🌽 Thanks to these excellent crops, more farmers arrived.','☀️ Thanks to the tides, the wall became stronger.']},
 {s:'🐑 Too many sheep were kept on a dry hillside.', c:['🌱 They ate the grass faster than it could grow back.','💨 With no roots to hold it, the soil was blown away.','🌧️ When heavy rain came, there was nothing left to soak it up.','🏘️ The water rushed down and flooded the village below.','🌳 After this disaster, trees were planted on the hill.'], d:['🥛 As a result, the farmers bought even more sheep.','🏖️ The flood was caused by the new trees.']}
 ]},
 board:{t:'Bảng tin làng xanh', n:[
  ['🏖️ Beach clean','Meet at the pier, Sunday 8 a.m. Gloves and bags are provided. Under-12s must come with an adult.'],
  ['🍎 Free trees','Fifty young apple trees to give away. Collect them yourself before the end of the month.'],
  ['📱 Old phones wanted','We repair them and send them to schools. Broken screens are not a problem.'],
  ['🐦 River watch','Can you spare ten minutes a week? Count the birds you see and send us the number.'],
  ['🛢️ Rain barrels','Pay up to a third less for water. We deliver and fit the barrel for £20.'],
  ['🌾 Talk: the lost marsh','Dr Ellis explains why the coast is losing its wetlands. Town hall, Friday evening.'],
  ['🚗 Car share','Driving to the city every day? Fill the empty seats and split the petrol.'],
  ['🌱 Seed swap',"Bring seeds you don't need, leave with ones you do. Money is not accepted."]],
  r:[['My bills go up every time I water the garden. What can I do about it?',4,'"Pay up to a third less for water".'],['My mobile fell down the stairs. Is it only good for the bin?',2,'"Broken screens are not a problem".'],["I'd love to help nature, but I only have a few spare minutes.",3,'"ten minutes a week" hợp với người bận.'],['I commute alone, and fuel is getting expensive.',6,'"split the petrol" là chia tiền xăng.'],["I've got plenty of tomato seeds. I'd rather have some beans.",7,'Đổi hạt giống, không dùng tiền.'],['My nine-year-old and I are free on Sunday morning.',0,'Trẻ dưới 12 tuổi đi cùng người lớn là được.'],['Can somebody bring me an apple tree? I have no car.',-1,'"Collect them yourself": phải tự đến lấy, nên không tờ nào hợp.'],['I want to understand what is happening to the land near the sea.',5,'"why the coast is losing its wetlands".']]}},
'PRE-R2':{ order:{t:'Kiến trúc sư phục dựng', ex:'Chỉ còn bản ghi chép cũ. Em đọc rồi dựng lại công trình như nó đang có ngày nay.', house:1, s:[['Số tầng',['2 floors','3 floors','4 floors']],['Mái',['flat roof','dome','spire']],['Phía trước',['statue','fountain','stairs']]], r:[
  {x:'The first design had four floors, but the duke could afford only three, and nobody ever added the fourth. The roof was flat until 1840, when a dome was built on top. A fountain was planned for the front. The duke preferred a statue of himself.', a:[1,1,0], y:['"could afford only three"','"flat until 1840, when a dome was built"','"The duke preferred a statue"']},
  {x:'The library is one floor lower than the town hall, which has four. Critics hated its dome so much that it was replaced by a spire. Visitors now walk past a fountain where a statue of the king once stood.', a:[1,2,1], y:['thấp hơn toà bốn tầng một tầng','"replaced by a spire"','tượng là trước đây, nay là đài phun nước']},
  {x:'At first sight, the museum seems to have three floors. In fact there are only two, as the upper windows are painted on. Unlike its neighbours, it has neither a dome nor a spire. You enter by wide stone stairs, which the architect loved most of all.', a:[0,0,2], y:['"In fact there are only two"','"neither a dome nor a spire"','"wide stone stairs"']},
  {x:'The tower was no taller than the church beside it: both had four floors. A storm brought down the spire in 1703. It was never rebuilt, and the roof has been flat ever since. The statue in front was moved to a museum, while the fountain was left where it was.', a:[2,0,1], y:['"both had four floors"','"It was never rebuilt… flat ever since"','tượng đã bị chuyển đi, đài phun nước còn lại']},
  {x:'Work on the palace was abandoned when two floors were finished. A century later, the city added two more. The new architect followed the original drawing, which showed a dome rather than a spire. As there was no money left for a statue, plain stairs were built instead.', a:[2,1,2], y:['hai tầng cộng thêm hai tầng','"a dome rather than a spire"','"plain stairs were built instead"']}
 ]},
 liar:{t:'Ai nói dối?', r:[
  ['Work on the bridge stopped in 1843 because the money had run out. Brunel died in 1859. The bridge was opened five years later, partly as a memorial to him.',[['Brunel was at the opening of the bridge.',0,'Brunel mất năm 1859, cầu mở năm năm sau đó.'],['The builders stopped because they had no money left.',1],['The bridge cost more than any other in the country.',2]]],
  ['The tower was refused permission twice. This was not because it was ugly: the neighbours simply feared that it would block their light.',[['Permission was turned down more than once.',1],['The neighbours objected because the tower was ugly.',0,'"not because it was ugly".'],['The tower was designed by a local architect.',2]]],
  ['The new museum is smaller than the old one, yet it attracts twice as many visitors.',[['Tickets are cheaper than they used to be.',2],['More people come now than before.',1],['The new museum is the larger of the two.',0,'"smaller than the old one".']]],
  ['Most of the statues in the garden were copied in the 1900s. Only two are original.',[['All of the statues are copies.',0,'Vẫn còn hai bức nguyên bản.'],['The copies were made in Italy.',2],['The majority of the statues are not original.',1]]],
  ['The emperor is said to have designed the palace himself, though no drawing by him has ever been found.',[["There is no firm proof that the emperor designed it.",1],["You can see the emperor's drawings in the palace.",0,'"no drawing by him has ever been found".'],['The palace took thirty years to build.',2]]]]}},
'PRE-R3':{ train:{t:'Ga quan điểm', q:'Câu này cho thấy người viết nghĩ gì về luật bắt buộc đi bầu?', b:['✅ Ủng hộ','❌ Phản đối','📄 Chỉ nêu sự thật'], r:[
  ['Voting takes ten minutes; surely that is not too much to ask.',0,'"surely that is not too much to ask" là đang thuyết phục.'],
  ['In some countries, people who do not vote pay a small fine.',2,'Chỉ kể lại luật, không khen chê.'],
  ['A vote given only to avoid a fine is worth very little.',1,'"worth very little" là chê.'],
  ['The law has been in force in Australia since 1924.',2,'Một mốc thời gian.'],
  ['It is hard to see what a free country gains by forcing people to vote.',1,'"hard to see what … gains" nghĩa là chẳng được gì.'],
  ['When everyone votes, politicians can no longer ignore the poor.',0,'Nêu một lợi ích của luật.'],
  ['Critics say the law takes away our freedom, yet nobody says that about taxes.',0,'Dẫn lời phe phản đối rồi bác lại bằng "yet".'],
  ['Supporters claim that it brings people together. I have yet to see any proof.',1,'Dẫn lời phe ủng hộ rồi nghi ngờ.'],
  ['The survey was carried out among 2,000 adults.',2,'Thông tin về cuộc khảo sát.'],
  ['What is called a duty here is little more than a threat.',1,'"little more than a threat" là chê nặng.']]},
 liar:{t:'Ai nói dối?', r:[
  ['Women over thirty got the vote in 1918. Younger women had to wait ten more years.',[['All women could vote from 1918.',0,'Chỉ phụ nữ trên ba mươi.'],['A woman of twenty-five could not vote in 1920.',1],['Most women over thirty voted in 1918.',2]]],
  ['The campaigners wore purple, white and green. Shops soon sold hats in these colours, and sales rose.',[['Green hats sold better than purple ones.',2],["Shops made money from the movement's colours.",1],['Shops refused to sell anything in these colours.',0,'"Shops soon sold hats in these colours".']]],
  ['The writer accepts that fines are unpopular, but argues that they work.',[['The writer knows that people dislike fines.',1],['The writer believes that fines have no effect.',0,'"argues that they work".'],['The writer has paid a fine.',2]]],
  ['Few historians now believe that the war alone won women the vote.',[['Most historians think the war was the only reason.',0,'"Few … believe that the war alone" là rất ít người nghĩ vậy.'],['The war is seen as just one of several reasons.',1],['Women did most of the factory work in the war.',2]]],
  ['Crime fell after the new law was passed. However, it had already been falling for five years.',[['The law was popular with the police.',2],['The fall in crime began before the law.',1],['Crime was rising until the law was passed.',0,'"had already been falling for five years".']]]]}},
'PRE-R4':{ train:{t:'Ga tiêu đề', q:'Câu này thuộc về phần nào của bài viết về ngôi trường không thời khoá biểu?', b:['🧭 How the school works','📊 What the results show','😟 What people worry about'], r:[
  ['There is no timetable: pupils decide each morning what to study.',0,'Tả cách trường hoạt động.'],
  ['Exam marks are close to the national average.',1,'Nói về kết quả thi.'],
  ['Some parents fear that shy children will be left behind.',2,'"fear" là nỗi lo.'],
  ['Teachers give help only when it is asked for.',0,'Tả cách thầy cô làm việc.'],
  ['Nine out of ten leavers find work or a college place.',1,'Một con số về kết quả.'],
  ['What if a child never chooses maths?',2,'Câu hỏi này nêu một nỗi lo.'],
  ['Children of different ages share the same rooms.',0,'Tả cách tổ chức lớp.'],
  ['Critics doubt that the idea would suit a large city school.',2,'"doubt" là nghi ngờ.'],
  ['Fewer pupils miss lessons than in other schools nearby.',1,'So sánh kết quả với trường khác.'],
  ['Rules are agreed at a weekly meeting, where pupils vote.',0,'Tả cách đặt ra nội quy.']]},
 fix:{t:'Soát báo trước giờ in', r:[
  ['The researchers compared three groups of women. Those who had learned to read as adults lost fewer babies than those who had never learned. The lessons did not teach health, so the reason must lie elsewhere.','Researchers|compared|{two=>three/four}|groups of women.|Women who|learned to read|{as children=>as adults/at work}|lost|fewer babies.|This is surprising|because|the lessons|{taught=>did not teach/often taught}|health.'],
  ['At this school, pupils choose their own lessons. Most leave with results close to the national average. Some experts warn that the idea may not work in larger schools.','At this school,|{teachers=>pupils/parents}|choose|the lessons.|Results are|{far above=>close to/far below}|the national average.|Experts say|the idea|{will certainly work=>may not work/has never worked}|in bigger schools.'],
  ['Reading aloud helps children only if an adult talks with them about the story. Ten minutes a day is enough; an hour brings no extra benefit.','Reading aloud|{always=>sometimes/never}|helps children.|An adult should|{stay silent=>discuss the story/choose the ending}.|Ten minutes|is enough,|and|a whole hour|brings|{much more=>no extra/twice the}|benefit.']]}},
'PRE-R5':{ domino:{t:'Domino chuyện toà soạn', r:[
 {s:'📷 A student filmed a fire on a phone.', c:['📡 The video was online before any journalist had arrived.','📺 Having no pictures of its own, the TV station asked to use it.','💷 The student agreed, on condition that the station paid.','🤝 The station was so pleased with the result that it offered the student a job.','🎙️ Today that former amateur runs the news desk.'], d:['🚒 Because the firefighters were late, the TV station closed.','🙅 As nobody had filmed the fire, there was nothing to see.']},
 {s:"✏️ A newspaper spelled the mayor's name wrong.", c:['📞 The mayor rang the editor to complain about it.','📄 The editor promised that a correction would appear the next day.','🔎 It did, but in tiny letters at the bottom of page 20.','🤷 Not surprisingly, hardly anyone saw it there.','🗞️ Since then, corrections have been printed on the front page.'], d:['🎉 As the name was spelled correctly, the mayor was delighted.','🔇 As the mayor had not rung, the editor knew nothing about it.']}
 ]},
 board:{t:'Bảng tin toà soạn', n:[
  ['🌙 Night editor',"Check tomorrow's stories for mistakes. Work starts when most people go to bed."],
  ['⛈️ Photos wanted',"Did you see Saturday's storm? We pay £30 for every picture we print."],
  ['🕵️ Spot the fake','Learn how to check where a photo really comes from. Two evenings, online, free.'],
  ['🖍️ Cartoonist','Make our readers laugh once a week. Send us three drawings.'],
  ['📻 Local radio','Volunteers needed to read the news to blind listeners. A clear voice matters more than experience.'],
  ['📮 Complaints','Have we made an error about you? Write to us within 28 days and we will print a correction.'],
  ['🗄️ Old newspapers','Copies from 1920 to 1980 can be read in our library. They may not be taken away.'],
  ['🎒 Teen page','Are you under 18? Write 300 words about your school. The best piece appears every Friday.']],
  r:[['The paper said I was arrested. It was my neighbour!',5,'"made an error about you… we will print a correction".'],["My cousin keeps sending me pictures I don't believe.",2,'Học cách kiểm tra ảnh thật hay giả.'],["I'm fifteen, and I love writing.",7,'"Are you under 18?"'],["I'm good with a pencil, but I can't write.",3,'"three drawings".'],['I took a great shot of the lightning on Saturday.',1,'Trận bão hôm thứ Bảy, có ảnh thì được trả tiền.'],["I sleep all day, so I need a job after dark.",0,'"when most people go to bed".'],["I'd like to borrow a paper from 1950 and read it at home.",-1,'"They may not be taken away": chỉ được đọc tại chỗ.'],["People say I'm easy to understand. I'd be happy to work for nothing.",4,'"Volunteers", "a clear voice".']]}},
'PRE-R6':{ lab:{t:'Xưởng máy móc', r:[
 {g:'Máy hơi nước bơm nước mỏ', p:'🚂', x:"There is no steam until the fire under the boiler has been lit. Steam fills the cylinder, and lifts the piston, as soon as the steam valve is opened. Cold water is then sprayed in. Before this happens, however, the valve has to be closed, or more steam will keep coming in. The spray leaves an empty space under the piston, which falls and pulls the beam. That is what lifts the water out of the mine.",
  s:[['🔥','Light the fire under the boiler','Chưa có lửa thì không có hơi: piston nằm im.','🧱'],['🔓','Open the steam valve','Hơi bị nhốt trong nồi, càng lúc càng căng: BÙM!','💥',1],['🔒','Close the steam valve','Van còn mở: hơi cứ tràn vào, phun nước mãi piston không hạ.','♨️'],['💦','Spray in cold water','Hơi còn nguyên trong xi lanh: piston kẹt trên cao, cần không nhúc nhích.','🧱'],['⚖️','Let the beam lift the water','','']],
  d:[['🧯','Pour water on the fire','Dập mất lửa rồi! Cả mỏ ngập nước.','🌊']]},
 {g:'Đá lạnh giữa sa mạc', p:'🧊', x:'On winter nights, water was led along a channel into shallow pools. It was left there until morning, by which time a layer of ice had formed. The workers, who had to finish before sunrise, cut the ice into blocks. These were covered with straw, but only after they had been carried down into the pit.',
  s:[['🚰','Lead water into the pools','Hồ cạn khô: sáng ra chỉ có cát.','🏜️'],['🌙','Leave it overnight','Nước chưa đông mà đã cắt: ướt hết người.','💦'],['🪚','Cut the ice into blocks','Tảng đá to quá, trượt khỏi tay và vỡ vụn.','🫨'],['⬇️','Carry the blocks into the pit','Phủ rơm ngoài trời: mặt trời lên, đá tan sạch.','💧'],['🌾','Cover them with straw','','']],
  d:[['☀️','Wait for the sun to rise','Mặt trời lên: đá thành vũng nước.','💧']]},
 {g:'Chai thuỷ tinh tái chế', p:'🍾', x:'Glass bottles can be melted and used again and again. They are crushed before they go into the furnace, since small pieces melt faster. Any metal cap must be removed first of all, because it would damage the crusher. The bottles, which are often sticky, are washed once the caps are off. The liquid glass that comes out of the furnace is blown into a new shape.',
  s:[['🧲','Remove the metal cap','Nắp kim loại lọt vào: răng máy nghiền gãy rắc!','💥',1],['🚿','Wash the bottle','Chai còn dính nước ngọt: thuỷ tinh ra màu nâu xỉn.','🟤'],['🔨','Crush it','Cả chai to vào lò: chảy nửa vời, méo xẹo.','🫠'],['🔥','Melt it in the furnace','Thổi vào vụn thuỷ tinh nguội: bay tung toé.','💨'],['🎈','Blow it into a new shape','','']],
  d:[['🧊','Freeze the pieces','Đông lạnh thuỷ tinh: chẳng có gì xảy ra, mất cả buổi.','🧊']]}
 ]},
 liar:{t:'Ai nói dối?', r:[
  ['The engine used a great deal of coal. Mine owners did not mind, since coal cost them almost nothing.',[['The engine was sold to other countries.',2],['Mine owners complained about the price of coal.',0,'"did not mind".'],['The engine was not economical.',1]]],
  ['The pump, which was added in 1712, can lift ten buckets of water a minute.',[['The pump was part of the machine from the start.',0,'"was added in 1712" là thêm vào sau.'],['The pump was put in later.',1],['The pump is made of copper.',2]]],
  ['The filter must be cleaned every week. The belt, on the other hand, needs changing only once a year.',[['The filter needs attention more often than the belt.',1],['The belt costs more than the filter.',2],['Both parts need attention every week.',0,'Dây đai chỉ thay mỗi năm một lần.']]],
  ['The dome keeps the heat out, while the hole at the top lets warm air escape.',[['Hot air leaves through the top.',1],['The hole is there to let warm air in.',0,'"lets warm air escape" là cho khí nóng thoát ra.'],['The dome is painted white.',2]]],
  ['The machine stops by itself if the door is opened. To start it again, you have to press the green button.',[['The machine starts again when you close the door.',0,'Phải bấm nút xanh.'],['The red button is for emergencies.',2],['Opening the door stops the machine.',1]]]]}},
'PRE-R7':{ train:{t:'Ga tiêu đề', q:'Câu này thuộc về phần nào của bài viết về thói quen làm nhiều việc một lúc?', b:['💸 The real cost','📱 Why teenagers do it','🛠️ What can help'], r:[
  ['Switching between tasks makes each one take longer.',0,'Cái giá: tốn thời gian hơn.'],
  ['Friends expect an answer within minutes.',1,'Lý do các bạn trẻ luôn trả lời ngay.'],
  ['Leave the phone in another room for half an hour.',2,'Một lời khuyên.'],
  ['Students who were interrupted made twice as many mistakes.',0,'Cái giá: nhiều lỗi hơn.'],
  ['Doing several things at once feels exciting.',1,'Lý do người ta thích làm vậy.'],
  ['Work in short blocks, with a real break after each.',2,'Một lời khuyên.'],
  ['Nobody wants to be the last to hear the news.',1,'Lý do luôn cầm điện thoại.'],
  ['After an interruption, the brain needs time to find its place again.',0,'Cái giá: não phải khởi động lại.'],
  ['Turning off alerts in the evening improves sleep.',2,'Một cách làm có ích.'],
  ['Homework is often dull, and a message is a welcome escape.',1,'Lý do dễ bị phân tâm.']]},
 fix:{t:'Soát báo trước giờ in', r:[
  ['Teenagers say that doing five things at once saves time. Tests show the opposite: the tasks took up to half as long again. Most of those tested did not notice.','Teenagers believe|that multitasking|saves|{money=>time/energy}.|In tests,|the work took|{less=>more/the same}|time.|{All=>Most/Few}|of those tested|did not notice.'],
  ['The brain does not do two things at once; it switches between them. Each switch takes a moment, and for older people it takes longer.','The brain|{does two things at once=>switches between tasks/rests between tasks}.|Every switch|takes|{no=>a little/too much}|time,|and|older people|switch|{faster=>more slowly/more often}.'],
  ['In half of the schools that started later, results improved. Students slept longer in nearly all of them, but many parents disliked the change.','When|school started|{earlier=>later/online},|students|slept longer|in nearly all schools.|Results improved|{everywhere=>in half of them/in none of them}.|Many parents|{welcomed=>disliked/suggested}|the change.']]}},
'PRE-R8':{ board:{t:'Bảng tin trạm y tế', n:[
  ['🚶 Walking group','Gentle walks every morning at 9. Nobody is left behind. Most of us are over 60.'],
  ['🩸 Give blood','It takes about an hour. You must be over 17 and in good health.'],
  ['🚭 Stop smoking','Six weeks of free support. Four out of ten people who finish never smoke again.'],
  ['🌙 Sleep line','Awake at 3 a.m. most nights? Talk to a nurse by phone. No appointment needed.'],
  ['🪑 Back pain class','Exercises for people who sit all day. Not suitable after an operation.'],
  ['🥗 Cooking for one','Cheap, healthy meals in twenty minutes. A few places left on Thursdays.'],
  ['🤧 Allergy test','Results in two days. Do not take any medicine the day before.'],
  ['💬 Talking helps','Feeling low for more than two weeks? Meet others who understand. Everything stays private.']],
  r:[["I've tried to give up cigarettes three times.",2,'"free support" để bỏ thuốc.'],['I work at a desk and I can hardly stand up straight.',4,'"people who sit all day".'],['I live alone, and I eat nothing but crisps.',5,'Nấu ăn cho một người, rẻ và lành mạnh.'],['My nose runs every time I see a cat.',6,'Dấu hiệu dị ứng.'],['My grandfather wants to exercise, but not too fast.',0,'"Gentle walks… Nobody is left behind".'],["I'm sixteen and healthy. Can I give blood?",-1,'"You must be over 17": chưa đủ tuổi.'],["I've been sad all month, but I don't want people to know.",7,'"Everything stays private".'],["I'm exhausted. I lie in bed for hours with my eyes open.",3,'Mất ngủ thì gọi đường dây này.']]},
 liar:{t:'Ai nói dối?', r:[
  ['Most patients felt better within a week, although a few needed a second course of tablets.',[['Some patients needed more tablets than others.',1],['Every patient was better after a week.',0,'"Most", không phải tất cả.'],['The tablets caused headaches.',2]]],
  ['Hardly anyone in the group had slept for eight hours.',[['Most of the group had slept for eight hours.',0,'"Hardly anyone" là gần như không ai.'],['The group had drunk coffee.',2],["Very few people had a full night's sleep.",1]]],
  ['Walking may help people with mild depression. It should not replace treatment.',[['Running is better than walking.',2],['Walking could be good for some patients.',1],['People who walk no longer need treatment.',0,'"It should not replace treatment".']]],
  ['Neither of the two medicines worked for children, but both helped adults.',[['One of the medicines helped children.',0,'"Neither" là không thuốc nào.'],['Adults were helped by each of the medicines.',1],['The medicines are sold in every country.',2]]],
  ['The number of new cases has halved since May. Doctors welcome this, but the illness has not gone.',[['There are fewer new cases than in May.',1],['The illness came from abroad.',2],['The illness has disappeared.',0,'"has not gone".']]]]}},
'PRE-R9':{ board:{t:'Bảng tin phố chợ', n:[
  ['🔧 Library of things','Why buy a drill you use once a year? Borrow tools from us for £3 a day.'],
  ['🏪 Shop to rent','Small shop near the station. You must sign for at least two years.'],
  ['💡 Business advice','Thinking of starting a company? The first meeting is free.'],
  ['🪑 Second-hand office','Desks and chairs at half price. Buyers arrange their own transport.'],
  ['🥐 Partner wanted','My bakery is doing well and needs a second oven. Pay for it, and you get a share of the profit.'],
  ['🧸 Saturday job',"Help in our toy shop. You needn't have experience, but you must like children."],
  ['🧾 Debt help',"Bills you can't pay? We talk to the bank for you. We never charge."],
  ['⛺ Market stall','Sell what you make. £10 for a morning, and you can stop whenever you like.']],
  r:[["I've saved some money, and I'd like it to grow.",4,'Góp tiền, nhận phần lợi nhuận.'],["I owe three companies, and I can't sleep.",6,'"Bills you can\'t pay?"'],['I knit hats. Would people buy them? I want to find out before I rent anything.',7,'Bán thử một buổi, dừng lúc nào cũng được.'],["I've got an idea for a firm, but no clue how to begin.",2,'"Thinking of starting a company?"'],['I need to put up one shelf, and I have no tools.',0,'Mượn dụng cụ, khỏi mua.'],["I'd like a shop, but only for the summer.",-1,'"at least two years": phải thuê ít nhất hai năm.'],["I'm free at weekends, and I've never had a job.",5,'"You needn\'t have experience".'],["We're opening an office. We haven't got much to spend, but we do have a van.",3,'Nửa giá, và phải tự chở về.']]},
 liar:{t:'Ai nói dối?', r:[
  ["Members must return tools within seven days. They needn't clean them first.",[['You cannot keep a tool for two weeks.',1],['You have to clean the tools before you return them.',0,'"needn\'t clean" là không cần rửa.'],['Tools are checked by an engineer.',2]]],
  ["Small firms don't have to publish their costs, but they are required to report their profits.",[['Small firms may keep their profits secret.',0,'"are required to report their profits".'],['Small firms pay less tax.',2],['Publishing costs is a choice for small firms.',1]]],
  ['Ms Haan and Mr Peeters opened the shop together. He left after a year; she still runs it.',[['They argued about money.',2],['The shop had two owners at the beginning.',1],['Mr Peeters now runs the shop alone.',0,'"He left"; người còn lại là Ms Haan.']]],
  ['Prices rose by two per cent last year, while wages went up by five.',[['Pay increased more than prices did.',1],['Prices went up faster than wages.',0,'Hai phần trăm so với năm phần trăm.'],['Most workers asked for more money.',2]]],
  ['The spray failed in homes but was loved by hotels, so the company stopped selling small bottles.',[['The spray sold best to families.',0,'"failed in homes but was loved by hotels".'],['The company gave up on small bottles.',1],['Hotels were given a discount.',2]]]]}},
'PRE-R10':{ train:{t:'Ga quan điểm', q:'Người viết câu này nghĩ gì về máy móc thông minh?', b:['🤖 Tin tưởng','😨 Nghi ngờ','📄 Chỉ nêu sự thật'], r:[
  ['The program has been used in forty hospitals since 2019.',2,'Chỉ có con số và mốc thời gian.'],
  ['It never gets tired, and that alone makes it safer than a driver at midnight.',0,'So sánh để khen máy.'],
  ['A tool that cannot explain its advice does not deserve our trust.',1,'"does not deserve our trust".'],
  ['Its errors are rare, and far rarer than our own.',0,'Máy ít lỗi hơn người.'],
  ["The company says the system is fair. It would, wouldn't it?",1,'"It would, wouldn\'t it?" là mỉa: công ty tất nhiên phải nói thế.'],
  ['The robot weighs 60 kilos and can climb stairs.',2,'Mô tả, không khen chê.'],
  ['We hand over our decisions and call it progress.',1,'Giọng mỉa ở "call it progress".'],
  ['One day, refusing such help will seem as odd as refusing glasses.',0,'Ngụ ý rằng máy có ích như cặp kính.'],
  ["About half of the people in the study chose the computer's answer.",2,'Một kết quả nghiên cứu.'],
  ['Impressive as the demonstration was, I would not get into that car.',1,'Khen trước, nhưng ý chính là không dám ngồi vào xe.']]},
 fix:{t:'Soát báo trước giờ in', r:[
  ["People forgive a doctor who makes a mistake, but one error is enough for them to stop trusting a machine. Newspapers make this worse by reporting the machine's failures and not its successes.",'People forgive|{machines=>doctors/patients}|more easily.|After|{many errors=>a single error/a whole year},|they stop trusting|a computer.|Newspapers|{reduce=>add to/ignore}|the problem|by reporting|only failures.'],
  ["When users could change the program's answer a little, they trusted it more, even though the changes hardly improved the result.",'Users trusted|the program|{less=>more/blindly}|when|they could|{ignore=>adjust/print}|its answer.|Their changes|{greatly=>hardly/suddenly}|improved|the result.'],
  ['By 2040, robots will probably do most of the heavy work in care homes. They are unlikely to replace nurses, whose main job is to listen.',"Robots|{already do=>will probably do/will never do}|most heavy work|in care homes.|They|{will soon=>probably won't/used to}|replace nurses,|whose|main job|is to|{lift patients=>listen/give medicine}."]]}}
};
