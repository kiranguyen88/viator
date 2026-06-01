export interface Quote {
  text: string;
  textVi?: string;
  author: string;
  source: string;
}

// ── English quotes ────────────────────────────────────────────────────────────
export const enQuotes: Quote[] = [

  // Philosophy
  { text: "The unexamined life is not worth living.", author: "Socrates", source: "Apology" },
  { text: "Man is by nature a political animal.", author: "Aristotle", source: "Politics" },
  { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle", source: "" },
  { text: "The price of apathy towards public affairs is to be ruled by evil men.", author: "Plato", source: "The Republic" },
  { text: "You have power over your mind, not outside events. Realise this, and you will find strength.", author: "Marcus Aurelius", source: "Meditations" },
  { text: "Dwell on the beauty of life. Watch the stars, and see yourself running with them.", author: "Marcus Aurelius", source: "Meditations" },
  { text: "The soul that has no established aim loses itself.", author: "Michel de Montaigne", source: "Essays" },
  { text: "I think, therefore I am.", author: "René Descartes", source: "Discourse on the Method" },
  { text: "Man is condemned to be free.", author: "Jean-Paul Sartre", source: "Existentialism Is a Humanism" },
  { text: "Hell is other people.", author: "Jean-Paul Sartre", source: "No Exit" },
  { text: "God is dead. God remains dead. And we have killed him.", author: "Friedrich Nietzsche", source: "The Gay Science" },
  { text: "That which does not kill us makes us stronger.", author: "Friedrich Nietzsche", source: "Twilight of the Idols" },
  { text: "To live is to suffer, to survive is to find meaning in the suffering.", author: "Friedrich Nietzsche", source: "" },
  { text: "Liberty consists in doing what one desires.", author: "John Stuart Mill", source: "On Liberty" },
  { text: "The only way to deal with an unfree world is to become so absolutely free that your very existence is an act of rebellion.", author: "Albert Camus", source: "" },
  { text: "In the depth of winter, I finally learned that within me there lay an invincible summer.", author: "Albert Camus", source: "" },
  { text: "One must imagine Sisyphus happy.", author: "Albert Camus", source: "The Myth of Sisyphus" },
  { text: "The absurd is the essential concept and the first truth.", author: "Albert Camus", source: "The Myth of Sisyphus" },

  // Literature – Western
  { text: "There is nothing either good or bad, but thinking makes it so.", author: "William Shakespeare", source: "Hamlet" },
  { text: "To be, or not to be, that is the question.", author: "William Shakespeare", source: "Hamlet" },
  { text: "We know what we are, but know not what we may be.", author: "William Shakespeare", source: "Hamlet" },
  { text: "All that glitters is not gold.", author: "William Shakespeare", source: "The Merchant of Venice" },
  { text: "The course of true love never did run smooth.", author: "William Shakespeare", source: "A Midsummer Night's Dream" },
  { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien", source: "The Fellowship of the Ring" },
  { text: "It is our choices that show what we truly are, far more than our abilities.", author: "J.K. Rowling", source: "Harry Potter and the Chamber of Secrets" },
  { text: "We accept the love we think we deserve.", author: "Stephen Chbosky", source: "The Perks of Being a Wallflower" },
  { text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.", author: "George R.R. Martin", source: "A Dance with Dragons" },
  { text: "It was the best of times, it was the worst of times.", author: "Charles Dickens", source: "A Tale of Two Cities" },
  { text: "It does not do to dwell on dreams and forget to live.", author: "J.K. Rowling", source: "Harry Potter and the Sorcerer's Stone" },
  { text: "There is no greater agony than bearing an untold story inside you.", author: "Maya Angelou", source: "I Know Why the Caged Bird Sings" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West", source: "" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost", source: "" },
  { text: "Two roads diverged in a wood, and I — I took the one less traveled by.", author: "Robert Frost", source: "The Road Not Taken" },
  { text: "Do I dare disturb the universe?", author: "T.S. Eliot", source: "The Love Song of J. Alfred Prufrock" },
  { text: "We shall not cease from exploration, and the end of all our exploring will be to arrive where we started and know the place for the first time.", author: "T.S. Eliot", source: "Little Gidding" },
  { text: "I am large, I contain multitudes.", author: "Walt Whitman", source: "Song of Myself" },

  // Dostoevsky / Tolstoy / Russian literature
  { text: "Beauty will save the world.", author: "Fyodor Dostoevsky", source: "The Idiot" },
  { text: "Pain and suffering are always inevitable for a large intelligence and a deep heart.", author: "Fyodor Dostoevsky", source: "Crime and Punishment" },
  { text: "The mystery of human existence lies not in just staying alive, but in finding something to live for.", author: "Fyodor Dostoevsky", source: "The Brothers Karamazov" },
  { text: "All happy families are alike; each unhappy family is unhappy in its own way.", author: "Leo Tolstoy", source: "Anna Karenina" },
  { text: "Everyone thinks of changing the world, but no one thinks of changing himself.", author: "Leo Tolstoy", source: "" },
  { text: "If you look for perfection, you'll never be content.", author: "Leo Tolstoy", source: "Anna Karenina" },

  // Kafka / Woolf / Hemingway / Orwell
  { text: "Don't bend; don't water it down; don't try to make it logical; don't edit your own soul according to the fashion.", author: "Franz Kafka", source: "" },
  { text: "A book must be the axe for the frozen sea within us.", author: "Franz Kafka", source: "Letters to Friends" },
  { text: "You cannot find peace by avoiding life.", author: "Virginia Woolf", source: "" },
  { text: "A woman must have money and a room of her own if she is to write fiction.", author: "Virginia Woolf", source: "A Room of One's Own" },
  { text: "The world is a fine place and worth the fighting for.", author: "Ernest Hemingway", source: "For Whom the Bell Tolls" },
  { text: "All you have to do is write one true sentence. Write the truest sentence that you know.", author: "Ernest Hemingway", source: "A Moveable Feast" },
  { text: "War is peace. Freedom is slavery. Ignorance is strength.", author: "George Orwell", source: "1984" },
  { text: "In a time of deceit, telling the truth is a revolutionary act.", author: "George Orwell", source: "" },

  // Wilde / Twain / Emerson
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde", source: "" },
  { text: "We are all in the gutter, but some of us are looking at the stars.", author: "Oscar Wilde", source: "Lady Windermere's Fan" },
  { text: "The truth is rarely pure and never simple.", author: "Oscar Wilde", source: "The Importance of Being Earnest" },
  { text: "The two most important days in your life are the day you are born and the day you find out why.", author: "Mark Twain", source: "" },
  { text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.", author: "Ralph Waldo Emerson", source: "Self-Reliance" },

  // Poetry – Global
  { text: "Out beyond ideas of wrongdoing and rightdoing, there is a field. I'll meet you there.", author: "Rumi", source: "" },
  { text: "The wound is the place where the light enters you.", author: "Rumi", source: "" },
  { text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.", author: "Rumi", source: "" },
  { text: "You are the universe in ecstatic motion.", author: "Rumi", source: "" },
  { text: "Where the mind is without fear and the head is held high — into that heaven of freedom, let my country awake.", author: "Rabindranath Tagore", source: "Gitanjali" },
  { text: "I have loved the stars too fondly to be fearful of the night.", author: "Sarah Williams", source: "The Old Astronomer" },
  { text: "Do not go gentle into that good night. Rage, rage against the dying of the light.", author: "Dylan Thomas", source: "Do Not Go Gentle into That Good Night" },
  { text: "Hope is the thing with feathers that perches in the soul.", author: "Emily Dickinson", source: "" },
  { text: "I dwell in Possibility.", author: "Emily Dickinson", source: "" },
  { text: "I carry your heart with me (I carry it in my heart).", author: "E.E. Cummings", source: "" },

  // Science / Thought
  { text: "Imagination is more important than knowledge.", author: "Albert Einstein", source: "" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", source: "" },
  { text: "The important thing is not to stop questioning.", author: "Albert Einstein", source: "" },
  { text: "It is not the strongest of the species that survives, nor the most intelligent; it is the one most responsive to change.", author: "Charles Darwin", source: "On the Origin of Species" },
  { text: "The world is a book, and those who do not travel read only one page.", author: "Saint Augustine", source: "Confessions" },

  // Modern voices
  { text: "The most courageous act is still to think for yourself. Aloud.", author: "Coco Chanel", source: "" },
  { text: "If you want to go fast, go alone. If you want to go far, go together.", author: "African Proverb", source: "" },
  { text: "The cave you fear to enter holds the treasure you seek.", author: "Joseph Campbell", source: "" },
  { text: "Not everything that is faced can be changed, but nothing can be changed until it is faced.", author: "James Baldwin", source: "" },
  { text: "You wanna fly, you got to give up the shit that weighs you down.", author: "Toni Morrison", source: "Song of Solomon" },
];

// ── Vietnamese literary & poetry quotes ───────────────────────────────────────
export const viQuotes: Quote[] = [

  // ── Nguyễn Du – Truyện Kiều ─────────────────────────────────────────────
  { text: "Trăm năm trong cõi người ta, chữ tài chữ mệnh khéo là ghét nhau.", author: "Nguyễn Du", source: "Truyện Kiều" },
  { text: "Đau đớn thay phận đàn bà, lời rằng bạc mệnh cũng là lời chung.", author: "Nguyễn Du", source: "Truyện Kiều" },
  { text: "Ngẫm hay muôn sự tại trời, trời kia đã bắt làm người có thân.", author: "Nguyễn Du", source: "Truyện Kiều" },
  { text: "Chữ tâm kia mới bằng ba chữ tài.", author: "Nguyễn Du", source: "Truyện Kiều" },
  { text: "Cảnh nào cảnh chẳng đeo sầu, người buồn cảnh có vui đâu bao giờ.", author: "Nguyễn Du", source: "Truyện Kiều" },
  { text: "Sen tàn cúc lại nở hoa, sầu dài ngày ngắn đông đà sang xuân.", author: "Nguyễn Du", source: "Truyện Kiều" },

  // ── Hồ Xuân Hương ────────────────────────────────────────────────────────
  { text: "Thân em vừa trắng lại vừa tròn, bảy nổi ba chìm với nước non.", author: "Hồ Xuân Hương", source: "Bánh trôi nước" },
  { text: "Rắn nát mặc dầu tay kẻ nặn, mà em vẫn giữ tấm lòng son.", author: "Hồ Xuân Hương", source: "Bánh trôi nước" },
  { text: "Ví đây đổi phận làm trai được, thì sự anh hùng há bấy nhiêu.", author: "Hồ Xuân Hương", source: "Đề đền Sầm Nghi Đống" },

  // ── Bà Huyện Thanh Quan ──────────────────────────────────────────────────
  { text: "Bước tới Đèo Ngang bóng xế tà, cỏ cây chen đá, lá chen hoa.", author: "Bà Huyện Thanh Quan", source: "Qua Đèo Ngang" },
  { text: "Dừng chân đứng lại trời non nước, một mảnh tình riêng ta với ta.", author: "Bà Huyện Thanh Quan", source: "Qua Đèo Ngang" },
  { text: "Chiều trời bảng lảng bóng hoàng hôn, tiếng ốc xa đưa vẳng trống dồn.", author: "Bà Huyện Thanh Quan", source: "Chiều hôm nhớ nhà" },
  { text: "Gác mái ngư ông về viễn phố, gõ sừng mục tử lại cô thôn.", author: "Bà Huyện Thanh Quan", source: "Chiều hôm nhớ nhà" },

  // ── Nguyễn Bỉnh Khiêm ───────────────────────────────────────────────────
  { text: "Rượu đến cội cây, ta sẽ uống; nhìn xem phú quý tựa chiêm bao.", author: "Nguyễn Bỉnh Khiêm", source: "Thơ Nôm" },
  { text: "Thế sự tuần hoàn như nước chảy, biết đâu mà cạn, biết đâu nguồn.", author: "Nguyễn Bỉnh Khiêm", source: "Thơ Nôm" },
  { text: "Ta dại, ta tìm nơi vắng vẻ; người khôn, người đến chốn lao xao.", author: "Nguyễn Bỉnh Khiêm", source: "Nhàn" },

  // ── Nguyễn Công Trứ ──────────────────────────────────────────────────────
  { text: "Làm trai đứng ở trong trời đất, phải có danh gì với núi sông.", author: "Nguyễn Công Trứ", source: "Chí nam nhi" },
  { text: "Vòng trời đất dọc ngang, ngang dọc; nợ tang bồng vay trả, trả vay.", author: "Nguyễn Công Trứ", source: "Bài ca ngất ngưởng" },

  // ── Nguyễn Đình Chiểu ────────────────────────────────────────────────────
  { text: "Chở bao nhiêu đạo thuyền không khẳm, đâm mấy thằng gian bút chẳng tà.", author: "Nguyễn Đình Chiểu", source: "Dương Từ – Hà Mậu" },
  { text: "Trai thời trung hiếu làm đầu, gái thời tiết hạnh là câu trau mình.", author: "Nguyễn Đình Chiểu", source: "Lục Vân Tiên" },

  // ── Nguyễn Khuyến ────────────────────────────────────────────────────────
  { text: "Ao thu lạnh lẽo nước trong veo, một chiếc thuyền câu bé tẻo teo.", author: "Nguyễn Khuyến", source: "Thu điếu" },
  { text: "Tầng mây lơ lửng trời xanh ngắt, ngõ trúc quanh co khách vắng teo.", author: "Nguyễn Khuyến", source: "Thu điếu" },
  { text: "Trời thu xanh ngắt mấy tầng cao, cần trúc lơ thơ gió hắt hiu.", author: "Nguyễn Khuyến", source: "Thu vịnh" },

  // ── Đoàn Thị Điểm – Chinh phụ ngâm ─────────────────────────────────────
  { text: "Chàng tuổi trẻ vốn dòng hào kiệt, xếp bút nghiên theo việc đao cung.", author: "Đặng Trần Côn / Đoàn Thị Điểm", source: "Chinh phụ ngâm" },
  { text: "Chỉ ngang ngọn giáo vào ngàn hang beo, trông theo lá cờ mà khóc.", author: "Đặng Trần Côn / Đoàn Thị Điểm", source: "Chinh phụ ngâm" },

  // ── Thế Lữ ───────────────────────────────────────────────────────────────
  { text: "Ta sống mãi trong tình thương nỗi nhớ, thuở tung hoành hống hách những ngày xưa.", author: "Thế Lữ", source: "Nhớ rừng" },
  { text: "Gậm một khối căm hờn trong cũi sắt, ta nằm dài trông ngày tháng dần qua.", author: "Thế Lữ", source: "Nhớ rừng" },
  { text: "Nào đâu những đêm vàng bên bờ suối, ta say mồi đứng uống ánh trăng tan?", author: "Thế Lữ", source: "Nhớ rừng" },

  // ── Huy Cận ──────────────────────────────────────────────────────────────
  { text: "Sóng gợn tràng giang buồn điệp điệp, con thuyền xuôi mái nước song song.", author: "Huy Cận", source: "Tràng giang" },
  { text: "Lòng quê dợn dợn vời con nước, không khói hoàng hôn cũng nhớ nhà.", author: "Huy Cận", source: "Tràng giang" },

  // ── Lưu Trọng Lư ─────────────────────────────────────────────────────────
  { text: "Con nai vàng ngơ ngác, đạp trên lá vàng khô.", author: "Lưu Trọng Lư", source: "Tiếng thu" },
  { text: "Em không nghe rừng thu, lá thu kêu xào xạc?", author: "Lưu Trọng Lư", source: "Tiếng thu" },

  // ── Xuân Diệu ────────────────────────────────────────────────────────────
  { text: "Tôi muốn tắt nắng đi cho màu đừng nhạt mất, tôi muốn buộc gió lại cho hương đừng bay đi.", author: "Xuân Diệu", source: "Vội vàng" },
  { text: "Mau đi thôi! Mùa chưa ngả chiều hôm, ta muốn ôm cả sự sống mới bắt đầu mơn mởn.", author: "Xuân Diệu", source: "Vội vàng" },
  { text: "Yêu, là chết ở trong lòng một ít, vì mấy khi yêu mà chắc được yêu?", author: "Xuân Diệu", source: "Yêu" },
  { text: "Hỡi xuân hồng, ta muốn cắn vào ngươi!", author: "Xuân Diệu", source: "Vội vàng" },

  // ── Hàn Mặc Tử ──────────────────────────────────────────────────────────
  { text: "Sao anh không về chơi thôn Vỹ? Nhìn nắng hàng cau nắng mới lên.", author: "Hàn Mặc Tử", source: "Đây thôn Vỹ Dạ" },
  { text: "Áo em trắng quá nhìn không ra, ở đây sương khói mờ nhân ảnh.", author: "Hàn Mặc Tử", source: "Đây thôn Vỹ Dạ" },
  { text: "Thuyền ai đậu bến sông trăng đó, có chở trăng về kịp tối nay?", author: "Hàn Mặc Tử", source: "Đây thôn Vỹ Dạ" },
  { text: "Trăng nằm sóng soải trên cành liễu, đợi gió đông về để lả lơi.", author: "Hàn Mặc Tử", source: "Bẽn lẽn" },

  // ── Nguyễn Bính ──────────────────────────────────────────────────────────
  { text: "Hôm qua em đi tỉnh về, hương đồng gió nội bay đi ít nhiều.", author: "Nguyễn Bính", source: "Chân quê" },
  { text: "Thôn Đoài ngồi nhớ thôn Đông, một người chín nhớ mười mong một người.", author: "Nguyễn Bính", source: "Tương tư" },
  { text: "Nhà tôi ở cuối thôn Đoài, có giàn thiên lý có người tôi thương.", author: "Nguyễn Bính", source: "Tương tư" },
  { text: "Bao giờ bến mới gặp đò? Hoa khuê các bướm giang hồ gặp nhau?", author: "Nguyễn Bính", source: "Tương tư" },

  // ── Chế Lan Viên ─────────────────────────────────────────────────────────
  { text: "Khi ta ở, chỉ là nơi đất ở. Khi ta đi, đất đã hoá tâm hồn.", author: "Chế Lan Viên", source: "Tiếng hát con tàu" },
  { text: "Con gặp lại nhân dân như nai về suối cũ, cỏ đón giêng hai, chim én gặp mùa.", author: "Chế Lan Viên", source: "Tiếng hát con tàu" },
  { text: "Ôi! Tổ quốc ta, ta yêu như máu thịt, như mẹ cha ta, như vợ như chồng.", author: "Chế Lan Viên", source: "Sao chiến thắng" },

  // ── Phạm Tiến Duật ───────────────────────────────────────────────────────
  { text: "Không có kính không phải vì xe không có kính, bom giật, bom rung kính vỡ đi rồi.", author: "Phạm Tiến Duật", source: "Bài thơ về tiểu đội xe không kính" },
  { text: "Xe vẫn chạy vì miền Nam phía trước, chỉ cần trong xe có một trái tim.", author: "Phạm Tiến Duật", source: "Bài thơ về tiểu đội xe không kính" },

  // ── Xuân Quỳnh ───────────────────────────────────────────────────────────
  { text: "Dữ dội và dịu êm, ồn ào và lặng lẽ — sóng không hiểu nổi mình, sóng tìm ra tận bể.", author: "Xuân Quỳnh", source: "Sóng" },
  { text: "Ở ngoài kia đại dương trăm ngàn con sóng đó, con nào chẳng tới bờ dù muôn vời cách trở.", author: "Xuân Quỳnh", source: "Sóng" },
  { text: "Cuộc đời tuy dài thế, năm tháng vẫn đi qua — như biển kia dẫu rộng, mây vẫn bay về xa.", author: "Xuân Quỳnh", source: "Sóng" },

  // ── Tố Hữu ───────────────────────────────────────────────────────────────
  { text: "Còn non, còn nước, còn người — còn về, còn nhớ, còn thương.", author: "Tố Hữu", source: "Việt Bắc" },
  { text: "Ta về mình có nhớ ta, ta về ta nhớ những hoa cùng người.", author: "Tố Hữu", source: "Việt Bắc" },

  // ── Nguyễn Trãi ──────────────────────────────────────────────────────────
  { text: "Việc nhân nghĩa cốt ở yên dân, quân điếu phạt trước lo trừ bạo.", author: "Nguyễn Trãi", source: "Bình Ngô Đại Cáo" },
  { text: "Núi sông bờ cõi đã chia, phong tục Bắc Nam cũng khác.", author: "Nguyễn Trãi", source: "Bình Ngô Đại Cáo" },

  // ── Lý Thường Kiệt ───────────────────────────────────────────────────────
  { text: "Nam quốc sơn hà Nam đế cư, tiệt nhiên định phận tại thiên thư.", author: "Lý Thường Kiệt", source: "Nam Quốc Sơn Hà" },

  // ── Trịnh Công Sơn ───────────────────────────────────────────────────────
  { text: "Sống trong đời sống cần có một tấm lòng, để làm gì em biết không? Để gió cuốn đi.", author: "Trịnh Công Sơn", source: "Để gió cuốn đi" },
  { text: "Mỗi ngày tôi chọn một niềm vui, chọn những bông hoa và những nụ cười.", author: "Trịnh Công Sơn", source: "Mỗi ngày tôi chọn một niềm vui" },
  { text: "Hạt bụi nào hoá kiếp thân tôi, để một mai tôi về làm cát bụi.", author: "Trịnh Công Sơn", source: "Cát bụi" },
  { text: "Tôi là ai mà còn trần gian thế, tôi là ai mà yêu quá đời này.", author: "Trịnh Công Sơn", source: "Tôi ơi đừng tuyệt vọng" },

  // ── Thanh Hải ────────────────────────────────────────────────────────────
  { text: "Ta làm con chim hót, ta làm một cành hoa, ta nhập vào hòa ca, một nốt trầm xao xuyến.", author: "Thanh Hải", source: "Mùa xuân nho nhỏ" },

  // ── Đỗ Trung Quân ────────────────────────────────────────────────────────
  { text: "Quê hương là chùm khế ngọt cho con trèo hái mỗi ngày.", author: "Đỗ Trung Quân", source: "Quê hương" },
  { text: "Quê hương nếu ai không nhớ, sẽ không lớn nổi thành người.", author: "Đỗ Trung Quân", source: "Quê hương" },

  // ── Hồ Chí Minh ──────────────────────────────────────────────────────────
  { text: "Không có gì quý hơn độc lập, tự do.", author: "Hồ Chí Minh", source: "" },
  { text: "Cảnh khuya như vẽ người chưa ngủ, chưa ngủ vì lo nỗi nước nhà.", author: "Hồ Chí Minh", source: "Cảnh khuya" },
  { text: "Tiếng suối trong như tiếng hát xa, trăng lồng cổ thụ bóng lồng hoa.", author: "Hồ Chí Minh", source: "Cảnh khuya" },
];

export function getRandomQuote(lang: "en" | "vi"): Quote {
  const pool = lang === "vi" ? viQuotes : enQuotes;
  return pool[Math.floor(Math.random() * pool.length)];
}
