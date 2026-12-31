  const topics = {
    'parts-of-speech-nouns': {title:'名詞・冠詞', category:'品詞', lead:'名詞は人・物・事柄の名前です。英語では、数えられるかどうかと、冠詞を付けるかを同時に判断します。', pattern:'a / the / some + noun', point:'単数の可算名詞は、原則として a・an・the などの決定詞を必要とします。', example:['She bought a book.','彼女は本を1冊買った。'], related:['parts-of-speech-adjectives','prepositions']},
    'parts-of-speech-adjectives': {title:'形容詞', category:'品詞', lead:'形容詞は名詞の性質を説明し、be動詞などの補語にもなります。名詞を修飾する位置と、補語になる位置を見分けます。', pattern:'a useful tool / The tool is useful.', point:'名詞の前では名詞を説明し、be動詞の後では主語の状態を説明します。副詞との取り違えに注意します。', example:['Customer satisfaction is crucial.','顧客満足は極めて重要だ。'], related:['parts-of-speech-adverbs','verb-patterns-complement']},
    'parts-of-speech-adverbs': {title:'副詞', category:'品詞', lead:'副詞は動詞・形容詞・別の副詞・文全体を修飾します。「どのように」「どの程度」「いつ」を補う語です。', pattern:'work carefully / very useful / Fortunately, ...', point:'動詞を修飾するなら副詞が必要です。形容詞の -ly 形だけでなく、fast や hard のように形容詞と同形の副詞もあります。', example:['The team responded quickly.','チームは素早く対応した。'], related:['parts-of-speech-adjectives','conjunctions']},
    'verb-patterns-gerund-infinitive': {title:'動名詞・不定詞', category:'動詞の形', lead:'動詞の後には -ing を取るもの、不定詞 to do を取るもの、両方を取れて意味が変わるものがあります。', pattern:'avoid doing / decide to do / remember doing or to do', point:'動詞ごとの型を覚えるだけでなく、「行為を出来事として扱うか」「これから行うことを指すか」を意識すると定着します。', example:['We decided to postpone the meeting.','私たちは会議を延期することに決めた。'], related:['verb-patterns-transitive-intransitive','tenses-progressive']},
    'verb-patterns-transitive-intransitive': {title:'他動詞・自動詞', category:'動詞の形', lead:'他動詞は目的語を直接取れます。自動詞は目的語を直接取れず、必要なら前置詞を使います。', pattern:'discuss the issue / talk about the issue', point:'日本語訳が似ていても型が異なります。discuss about のように前置詞を重ねないことが重要です。', example:['We discussed the proposal.','私たちは提案について議論した。'], related:['prepositions','verb-patterns-complement']},
    'verb-patterns-complement': {title:'補語・文型', category:'文の骨格', lead:'補語は主語や目的語の説明を補う要素です。SVC と SVOC を押さえると、形容詞・名詞・不定詞の置き場所が見えます。', pattern:'S + be + C / S + V + O + C', point:'make O C や keep O C では、C が O の状態や変化を表します。', example:['The news made her happy.','その知らせは彼女を幸せにした。'], related:['parts-of-speech-adjectives','passive-voice']},
    'tenses-present-simple': {title:'現在形', category:'時制', lead:'現在形は「今この瞬間」だけではありません。習慣・一般的事実・予定表・状態を表します。', pattern:'I study every day. / The train leaves at six.', point:'進行形にしにくい状態動詞 know・believe・belong などは、現在形で状態を表します。', example:['The company operates globally.','その会社は世界的に事業を展開している。'], related:['tenses-progressive','tenses-present-perfect']},
    'tenses-present-perfect': {title:'現在完了', category:'時制', lead:'現在完了は have + 過去分詞で、過去の出来事を現在につなげます。継続・経験・完了・結果を文脈で読み分けます。', pattern:'have / has + past participle', point:'明確な過去の時点を表す yesterday や in 2020 とは通常一緒に使いません。現在との関係が中心です。', example:['She has worked here for ten years.','彼女は10年間ここで働いている。'], related:['tenses-past-simple','tenses-past-perfect','participles']},
    'tenses-past-simple': {title:'過去形', category:'時制', lead:'過去形は、過去のある時点で完結した出来事を表します。現在完了との違いは「現在とのつながり」を強調するかどうかです。', pattern:'verb-ed / irregular past form', point:'last week、ago、in 2024 など過去を特定する語があれば、まず過去形を検討します。', example:['The store opened last month.','その店は先月開店した。'], related:['tenses-present-perfect','tenses-past-perfect']},
    'tenses-past-perfect': {title:'過去完了', category:'時制', lead:'過去完了は、過去の基準時よりさらに前の出来事を示します。過去の出来事が二つあるときの時間関係を整理します。', pattern:'had + past participle', point:'before や by the time と組み合わせ、どちらが先に起きたかを明確にします。', example:['The train had left before we arrived.','私たちが着く前に電車は出発していた。'], related:['tenses-past-simple','tenses-present-perfect']},
    'tenses-progressive': {title:'進行形', category:'時制', lead:'進行形は be + -ing で、進行中の動作だけでなく、一時的な状況や変化の途中も表します。', pattern:'be + verb-ing', point:'状態動詞は通常進行形にしませんが、意図的な一時性や意味の変化で使われる場合があります。', example:['Sales are increasing this quarter.','今四半期、売上は伸びている。'], related:['tenses-present-simple','verb-patterns-gerund-infinitive']},
    'modals': {title:'助動詞', category:'動詞の形', lead:'can、may、must、should などの助動詞は、可能・義務・推量・助言といった話し手の判断を加えます。', pattern:'modal + base verb', point:'助動詞の後は必ず動詞の原形です。must not は「してはいけない」であり、don’t have to の「する必要がない」と区別します。', example:['You should submit the form today.','今日その書類を提出したほうがよい。'], related:['passive-voice','conditionals']},
    'passive-voice': {title:'受動態', category:'文の骨格', lead:'受動態は be + 過去分詞で、「誰がしたか」より「何がどうされたか」に焦点を置きます。', pattern:'be + past participle (+ by ...)', point:'動作の受動態と、状態を表す過去分詞を区別します。by 以下は重要でないとき省略されます。', example:['The report was completed yesterday.','報告書は昨日完成した。'], related:['participles','modals']},
    'relative-clauses': {title:'関係詞', category:'節・修飾', lead:'関係詞は、名詞を後ろから説明する節を作ります。先行詞と節の中で欠けている要素を見つけるのが基本です。', pattern:'the person who ... / the book that ...', point:'関係代名詞の直後の節に主語や目的語が足りないかを確認します。完全な文なら関係副詞や接続詞を疑います。', example:['This is the book that I recommended.','これは私が薦めた本です。'], related:['conjunctions','participial-clauses']},
    'conditionals': {title:'仮定法・条件文', category:'節・修飾', lead:'条件文は、実現可能な条件と、現実とは距離のある仮定を区別します。時制の形が「現実からの距離」を表します。', pattern:'If + past, would + base verb', point:'仮定法過去の past は、必ずしも過去の意味ではありません。現在の事実に反する仮定を表せます。', example:['If I had more time, I would travel more.','もっと時間があれば、もっと旅行するのに。'], related:['modals','subjunctive']},
    'participles': {title:'分詞', category:'動詞の形', lead:'現在分詞と過去分詞は、動詞由来の形容詞として名詞を説明します。能動か受動かを見極めます。', pattern:'a growing market / a broken window', point:'-ing は「〜している」、過去分詞は「〜される・〜された」という関係を表すことが基本です。', example:['We need a qualified candidate.','私たちは資格のある候補者を必要としている。'], related:['passive-voice','participial-clauses']},
    'participial-clauses': {title:'分詞構文', category:'節・修飾', lead:'分詞構文は、接続詞を伴う節を短くし、主節に情報を付け足す表現です。意味上の主語を確認します。', pattern:'Seeing the sign, I stopped. / Built in 1900, ...', point:'分詞構文の主語は原則として主節の主語と同じです。異なる場合は独立分詞構文など別の形を使います。', example:['Based on the data, we revised the plan.','そのデータに基づき、私たちは計画を修正した。'], related:['participles','conjunctions']},
    'conjunctions': {title:'接続詞', category:'節・修飾', lead:'接続詞は語句ではなく「節」と節をつなぎます。後ろに主語＋動詞が続くかを確認すると前置詞と区別できます。', pattern:'because S + V / although S + V', point:'because of の後ろは名詞、because の後ろは節です。接続詞の意味と文の構造をセットで覚えます。', example:['Although it was late, we continued.','遅かったが、私たちは続けた。'], related:['prepositions','relative-clauses']},
    'prepositions': {title:'前置詞', category:'節・修飾', lead:'前置詞は名詞と結び、時間・場所・関係を表します。直後には名詞相当語句が来ます。', pattern:'in / on / at / for / with + noun', point:'前置詞の後に動詞を置くなら、原則として動名詞にします。to は前置詞の場合と不定詞の場合があります。', example:['She is responsible for the project.','彼女はそのプロジェクトを担当している。'], related:['conjunctions','verb-patterns-transitive-intransitive']},
    'comparisons': {title:'比較', category:'修飾', lead:'比較は、二つ以上の対象を比べる表現です。比較級・最上級だけでなく as ... as、the 比較級, the 比較級も含みます。', pattern:'more efficient than / as soon as / the more ..., the more ...', point:'比較対象の形をそろえ、than 以下で何と何を比べているかを確認します。', example:['This method is more efficient than the old one.','この方法は古い方法より効率的だ。'], related:['parts-of-speech-adjectives','parts-of-speech-adverbs']},
    'questions-and-negatives': {title:'疑問文・否定文', category:'文の骨格', lead:'疑問文と否定文では、助動詞・be動詞・do のどれが文の操作を担うかを見ます。', pattern:'Do you ...? / Is she ...? / Why did ...?', point:'一般動詞の疑問文・否定文では do を使い、後ろの動詞を原形に戻します。', example:['Why did the client cancel the order?','なぜ顧客は注文を取り消したのですか。'], related:['modals','tenses-past-simple']},
    'reported-speech': {title:'間接話法', category:'節・修飾', lead:'間接話法は、発言内容を文の一部として伝える表現です。時制・代名詞・時を表す語が文脈に応じて変化します。', pattern:'She said that ... / He asked whether ...', point:'say と tell の目的語の取り方、ask の後ろの語順に注意します。', example:['She said that she was busy.','彼女は忙しいと言った。'], related:['conjunctions','tenses-past-perfect']},
    'subjunctive': {title:'仮定法現在・要求表現', category:'節・修飾', lead:'要求・提案・重要性を表す語の後では、that節の動詞に原形を使うことがあります。', pattern:'suggest that S + base verb', point:'The committee suggested that he be present. の be は原形です。should を伴う形もあります。', example:['It is essential that every member be informed.','全員に知らせることが不可欠だ。'], related:['conditionals','modals']},
    'emphasis-and-inversion': {title:'強調・倒置', category:'文の骨格', lead:'語順を変えて強調する表現です。否定語句が文頭に出る倒置や、It is ... that の強調構文を扱います。', pattern:'Never have I ... / It was A that ...', point:'文頭の否定表現に続く疑問文型の語順を見落とさないようにします。', example:['Never have I seen such a view.','私はこのような景色を見たことがない。'], related:['questions-and-negatives','tenses-present-perfect']}
  };
  const detail = {
    'tenses-past-simple': { meaning:'過去形が答えるのは「いつ起きたか」です。話し手が出来事を過去の一点として切り出しており、その出来事が今に続いているかは問題にしていません。<br><br>たとえば <em>I lost my key yesterday.</em> は「昨日なくした」という完結した報告です。鍵が今も見つかっていないかどうかは、この形だけでは分かりません。現在とのつながりを伝えたいときは [[tenses-present-perfect|現在完了]] を使います。', contrast:'<strong>過去形:</strong> I lost my key yesterday.（昨日という過去の時点）<br><strong>現在完了:</strong> I have lost my key.（今、鍵がないという結果が重要）', mistake:'<strong>× I have lost my key yesterday.</strong><br>yesterday、last week、three days ago、in 2024 のように完結した過去の時点があるときは、通常 [[tenses-past-simple|過去形]] を使います。', examples:[['We signed the contract on Monday.','署名した時点が月曜と明確なので過去形。'],['Did you see the email I sent?','did の後は動詞の原形 see。過去形 saw にしない。']]},
    'tenses-present-perfect': { meaning:'[[tenses-present-perfect|現在完了]]は「過去に起きたこと」を、現在の状況に関係づけて述べます。日本語では同じ「〜した」でも、文脈により継続・経験・完了・結果の4つに読み分けます。<br><br><strong>継続</strong>は for / since と共に期間を示し、<strong>経験</strong>は ever / never / before と共に「これまで」を示します。<strong>完了・結果</strong>では already / yet / just が目印になります。', contrast:'<strong>have lived here for ten years</strong> は今も住んでいる継続。<br><strong>lived here for ten years</strong> は、文脈次第で既に住んでいない期間にも使えます。', mistake:'<strong>× I have seen her last week.</strong><br>last week のような完結した過去の時点とは併用しません。過去の一点を言うなら [[tenses-past-simple|過去形]]、過去より前を示すなら [[tenses-past-perfect|過去完了]] を選びます。', examples:[['I have already sent the invoice.','請求書は「今は送付済み」という結果を表す。'],['Have you ever visited Kyoto?','ever は「これまでに」。経験を尋ねる典型。']]},
    'tenses-past-perfect': { meaning:'[[tenses-past-perfect|過去完了]]は、過去の基準時よりも前に完了していた出来事を表します。過去の出来事が二つ並ぶとき、先に起きたほうを had + 過去分詞 にします。<br><br>ただし、時間の前後が before / after で十分明白なら、必ずしも過去完了にする必要はありません。時間関係を強調・整理したいときに使います。', contrast:'When we arrived, the meeting <strong>had started</strong>. は「到着より前に開始済み」。<br>When we arrived, the meeting <strong>started</strong>. は「到着と同時に始まった」意味になり得ます。', mistake:'<strong>× After he had arrived, he had called me.</strong><br>二つとも過去完了にすると前後が分かりにくくなります。通常、先の出来事だけを過去完了にします。', examples:[['She had left before I called.','電話した時点より前に出発していた。'],['By the time the guests arrived, we had prepared everything.','到着時点までに準備が済んでいた。']]},
    'verb-patterns-gerund-infinitive': { meaning:'[[verb-patterns-gerund-infinitive|動名詞・不定詞]]は、動詞の後に続く「次の動詞の形」を決める規則です。avoid、enjoy、finish は -ing を取り、decide、hope、plan は to不定詞を取ります。<br><br>remember / stop / try のように、-ing と to不定詞の両方を取れて意味が変わる動詞は、丸暗記よりも「実際にしたこと」か「これからすること」かで捉えます。', contrast:'remember <strong>doing</strong> は「したことを覚えている」。remember <strong>to do</strong> は「するのを忘れない」。', mistake:'<strong>× We decided going by train.</strong><br>decide の後は to do。動詞ごとの型は、[[verb-patterns-transitive-intransitive|他動詞・自動詞]]と同じく「語の意味」ではなく「文型」で覚えます。', examples:[['She avoided talking about the problem.','avoid の後は動名詞。'],['We plan to launch the service in May.','plan の後は to不定詞。']]},
    'passive-voice': { meaning:'[[passive-voice|受動態]]は、動作を受ける側を主語にして、情報の焦点を移します。誰が行ったかよりも、何が処理されたか・どんな状態かを伝えたいときに使います。<br><br>形は be + [[participles|過去分詞]]。時制は be動詞側に出ます。was approved は過去、has been approved は現在完了、will be approved は未来です。', contrast:'The team completed the report. は「チーム」が主役。<br>The report was completed. は「報告書」の完了状態が主役です。', mistake:'<strong>× The report was completed by yesterday.</strong><br>by yesterday は「昨日までに」なので、通常は had been completed または was completed yesterday を文脈で選びます。', examples:[['The application will be reviewed within five days.','will be + 過去分詞で未来の受動態。'],['All seats have been reserved.','現在完了の受動態。今は予約済みという状態。']]},
    'relative-clauses': { meaning:'[[relative-clauses|関係詞]]は、前の名詞（先行詞）に説明を追加する節です。まず先行詞を見つけ、次に関係詞の後ろの節で主語・目的語・場所・時のどれが欠けているかを確認します。<br><br>who は人、which は物・事、that は人にも物にも使えます。関係副詞 where / when は後ろに完全文を取ります。', contrast:'the book <strong>that I bought</strong>：bought の目的語が欠けている。<br>the town <strong>where I live</strong>：I live は完全文で、場所を where が補う。', mistake:'<strong>× the book which I bought it</strong><br>which が目的語の役割をしているので it は重複します。関係詞節の中で何が欠けているかを必ず確認します。', examples:[['The person who called you is my manager.','who が called の主語。'],['This is the office where we held the meeting.','where は場所を表し、後ろは完全文。']]},
    'conditionals': { meaning:'[[conditionals|仮定法・条件文]]では、動詞の過去形が「過去」を意味するとは限りません。現在の事実から距離を取って「もし〜なら」と仮定するとき、If + 過去形、would + 原形を使います。<br><br>過去の事実に反する仮定は If + had + 過去分詞、would have + 過去分詞です。', contrast:'If it rains tomorrow, we will cancel. は実現可能な未来の条件。<br>If it rained tomorrow, we would cancel. は「そうはなさそうだが」という距離感を含みます。', mistake:'<strong>× If I would have time, ...</strong><br>通常 if節に would は置きません。would は主節で使います。助動詞の基本は [[modals|助動詞]]も参照してください。', examples:[['If I were you, I would accept the offer.','現在の事実に反する仮定。were は定型的に使える。'],['If she had studied, she would have passed.','過去の事実に反する仮定。']]},
    'prepositions': { meaning:'[[prepositions|前置詞]]は、名詞と後ろの語を結び、時間・場所・方向・原因・手段などの関係を作ります。前置詞の後ろには名詞、代名詞、または動名詞が来ます。<br><br>to は「不定詞の to」と「前置詞の to」があります。look forward to の to は前置詞なので、後ろは -ing です。', contrast:'because + 節 に対して、because of + 名詞。<br>interested in + 名詞 / 動名詞 に対して、interested to do は通常別の意味になります。', mistake:'<strong>× She is good at to speak English.</strong><br>at は前置詞なので、動詞なら speaking。接続詞との違いは [[conjunctions|接続詞]]を参照。', examples:[['He is responsible for managing the budget.','for の後なので managing。'],['The meeting starts at nine on Monday.','at は時刻、on は曜日。']]}
  };
  const textbookDetail = {
    'parts-of-speech-nouns': {
      meaning:'名詞は、人・物・概念を指すだけでなく、文の中で「何について述べるか」を定める中心語です。英語では名詞を使うたびに、<strong>数えられるか・単数か複数か・聞き手に特定できるか</strong>を判断します。日本語では省略される冠詞が、英語では情報の新旧を示す重要な印になります。<br><br>単数の可算名詞は、原則として裸では置けません。<em>a book</em>、<em>the book</em>、<em>my book</em> のように、冠詞・所有格・指示詞などの限定詞を一つ置きます。不可算名詞は数そのものを表さないため、必要なら <em>a piece of advice</em> のような単位表現で数えます。',
      structure:'<p><strong>名詞句の基本形：</strong>限定詞 + 前からの修飾 + 名詞 + 後ろからの修飾。文を読むときは、まず名詞句の最後にある中心語を見つけます。</p><ol><li>名詞の前に a / the / this / my / some があるかを確認する。</li><li>中心名詞が単数可算・複数可算・不可算のどれかを判定する。</li><li>of句・前置詞句・[[relative-clauses|関係詞節]]は、中心名詞の後ろから追加説明していると捉える。</li></ol>',
      contrast:'<strong>a / an</strong> は「多数のうち一つ・初登場」。<strong>the</strong> は「話し手と聞き手がどれか分かるもの」。複数形・不可算名詞の一般論では冠詞を置かないことがあります。<em>Dogs are friendly.</em> は犬一般、<em>The dogs are friendly.</em> は特定の犬です。',
      mistake:'<strong>× I bought book.</strong><br>book は単数可算名詞なので、<em>a book</em> などの限定詞が必要です。<br><strong>× an advice</strong><br>advice は不可算名詞です。<em>some advice</em> または <em>a piece of advice</em> と表します。',
      reading:'<p><strong>英作文の判断：</strong>日本語の「その」「ある」を機械的に the / a にしないでください。聞き手がその名詞を同定できる根拠があるかを先に考えます。</p><p><strong>読解の判断：</strong>初出の a が、次の文では the に変わる流れを追うと、文章内での話題の中心をつかめます。</p>',
      examples:[['A researcher proposed a new method.','初出の研究者と方法なので a を使う。'],['The method reduced the cost of production.','直前に出た method を the で受け、of句が cost の内容を限定する。']]
    },
    'parts-of-speech-adjectives': {
      meaning:'形容詞は名詞の性質を限定したり、主語・目的語の状態を説明したりする語です。名詞の前に置く用法を<strong>連体用法</strong>、be・become・seem などの後で補語になる用法を<strong>叙述用法</strong>と呼びます。<br><br>同じ意味でも置ける場所が限られる語があります。<em>a former manager</em> の former は通常名詞の前だけ、<em>afraid</em> は通常 be afraid のように補語として使います。語の意味だけでなく、置ける位置まで覚えると誤りを防げます。',
      structure:'<p><strong>二つの位置：</strong><em>a reliable source</em> では reliable が source を前から限定し、<em>The source is reliable.</em> では source の性質を述べます。</p><ol><li>be動詞や become の後なら、主語を説明する補語か確認する。</li><li>make / find / keep + O + C なら、形容詞が目的語の状態を説明する [[verb-patterns-complement|目的格補語]] である。</li><li>複数の形容詞では、意見・大きさ・年齢・色・原産・材料・名詞のおおまかな順を意識する。</li></ol>',
      contrast:'<strong>形容詞と副詞：</strong><em>a careful driver</em> の careful は名詞 driver を修飾する形容詞、<em>drive carefully</em> の carefully は動詞 drive を修飾する[[parts-of-speech-adverbs|副詞]]です。<em>friendly</em> や <em>likely</em> は -ly で終わっても形容詞です。',
      mistake:'<strong>× She speaks English fluent.</strong><br>speaks を説明するので副詞 <em>fluently</em> が必要です。<br><strong>× I am interesting in history.</strong><br>人が「興味を持つ」は <em>interested</em>、物事が「興味深い」は <em>interesting</em> です。',
      reading:'<p><strong>-ed / -ing の読み分け：</strong>-ing は感情を起こさせる側、-ed は感情を感じる側を表すのが基本です。<em>The lecture was boring.</em> と <em>I was bored.</em> を主語から判定します。</p><p><strong>限定か説明か：</strong>コンマの有無にも注意します。<em>the students who passed</em> は合格した学生に限定し、<em>the students, who passed,</em> は学生全体への補足説明になり得ます。</p>',
      examples:[['The manager kept the meeting short.','keep + O + C。short は meeting の状態を示す目的格補語。'],['The lecture was interesting, but the students were tired.','interesting は講義の性質、tired は学生の状態を表す。']]
    },
    'parts-of-speech-adverbs': {
      meaning:'副詞は動詞・形容詞・別の副詞・文全体に情報を足します。「どのように」「どの程度」「いつ」「どの立場から」を示すため、文の意味を細かく調整する働きがあります。<br><br>-ly を付ける語が代表的ですが、<em>fast</em>、<em>hard</em>、<em>late</em> のように形容詞と同形の副詞もあります。また <em>hard</em> と <em>hardly</em> のように、形が似ていて意味が大きく変わる組もあります。',
      structure:'<p><strong>修飾先をたどる：</strong>副詞を見たら、直後の語だけでなく「どの語句の意味を狭めているか」を考えます。</p><ol><li>動詞の近くなら動作の様子・頻度・時を示すか確認する。</li><li>形容詞や副詞の前なら程度を強める <em>very / quite / almost</em> かを確認する。</li><li>文頭の <em>Fortunately</em> や <em>probably</em> は、文全体への話し手の評価・確信度を示す。</li></ol>',
      contrast:'<strong>hard / hardly：</strong><em>work hard</em> は「熱心に働く」、<em>hardly work</em> は「ほとんど働かない」です。<strong>late / lately：</strong><em>arrive late</em> は「遅れて到着する」、<em>lately</em> は「最近」です。語尾だけで意味を推測しないことが重要です。',
      mistake:'<strong>× He explained the rule clear.</strong><br>explained を修飾するので <em>clearly</em>。<br><strong>× I very like this book.</strong><br>very は通常形容詞・副詞を修飾します。動詞 like を強めるなら <em>really</em> や <em>like ... very much</em> を使います。',
      reading:'<p><strong>位置で変わる意味：</strong><em>Only</em> の位置は特に重要です。<em>Only she told me.</em> は「彼女だけが」、<em>She only told me.</em> は「言っただけで、ほかはしなかった」のように焦点が変わります。</p><p><strong>頻度副詞：</strong>always / usually / often は一般動詞の前、be動詞の後が基本です。ただし文頭・文末に置くことで対比や強調を作ることもあります。</p>',
      examples:[['She almost finished the report.','almost は finished の完了にかかり、「完成しかけた」を表す。'],['Fortunately, the train arrived on time.','Fortunately は出来事全体への話し手の評価を添える文副詞。']]
    },
    'verb-patterns-gerund-infinitive': {
      meaning:'動名詞と to不定詞は、どちらも「動作」を名詞相当の内容として扱えますが、話し手がその動作をどう捉えるかが異なります。動名詞は経験済み・一般的な行為を一まとまりの事実として示しやすく、to不定詞は目的・意図・これから実現する行為へ向かう視点を持ちやすい形です。<br><br>ただし、この意味の傾向だけで全ては決まりません。avoid、enjoy、admit は -ing、decide、hope、refuse は to do のように、動詞ごとの選択制限があります。まず「その動詞がどの補語を取るか」を型として押さえ、その上で意味の違いを理解します。',
      structure:'<p><strong>動詞の後ろを三分類する：</strong>V + doing、V + to do、V + O + to do のどれかを判定します。文中に二つ目の動詞が出たら、最初の動詞が何を要求するかを確認します。</p><ol><li>avoid / finish / consider の後なら動名詞を疑う。</li><li>decide / plan / manage の後なら to不定詞を疑う。</li><li>want / tell / allow の後に人があれば、O + to do の可能性を確認する。</li></ol>',
      contrast:'<strong>remember doing / remember to do：</strong>前者は過去にした経験を覚えていること、後者は未来の行為を忘れずに実行すること。<strong>stop doing / stop to do：</strong>前者は行為を中止すること、後者は別の目的のために立ち止まることです。',
      mistake:'<strong>× We decided going by train.</strong><br>decide は通常 to不定詞を取ります。<br><strong>× I enjoyed to talk with her.</strong><br>enjoy の後は動名詞です。日本語訳だけで判断せず、動詞ごとの型を確認します。',
      reading:'<p><strong>意味が変わる動詞：</strong>try doing は「試しにしてみる」、try to do は「しようと努力する」。regret doing は過去の行為を後悔する、regret to do は残念ながら今から知らせる、という違いがあります。</p><p><strong>前置詞の後：</strong>前置詞の後に動詞を置くなら、原則は動名詞です。<em>look forward to meeting</em> の to は不定詞ではなく[[prepositions|前置詞]]です。</p>',
      examples:[['She stopped talking when the meeting began.','stop doing は「話すことをやめた」。'],['She stopped to talk to a customer.','stop to do は「顧客と話すために立ち止まった」。']]
    },
    'verb-patterns-transitive-intransitive': {
      meaning:'他動詞は目的語を直接取る動詞、自動詞は目的語を直接取れない動詞です。日本語ではどちらも「〜について話す」「〜に到着する」と訳せるため、英作文では特に混同しやすい領域です。<br><br><em>discuss the plan</em> の discuss は他動詞なので about を挟みません。一方で <em>talk about the plan</em> の talk は、内容を示すには about が必要です。動詞と前置詞の組を、意味ではなく一つの文型として覚えます。',
      structure:'<p><strong>目的語の位置を調べる：</strong>動詞の直後に名詞が来たとき、その名詞を直接目的語にできるかを確認します。</p><ol><li>V の直後の名詞を「〜を」と読めるなら他動詞の可能性がある。</li><li>前置詞を挟むなら、自動詞 + 前置詞の組か、他動詞の語法かを辞書で確認する。</li><li>受動態にできるかを試すと、直接目的語の有無を見つけやすい。</li></ol>',
      contrast:'<strong>arrive at / reach：</strong>arrive は自動詞なので <em>arrive at the station</em>、reach は他動詞なので <em>reach the station</em>。<strong>listen to / hear：</strong>listen to は意識して聞く自動詞句、hear は聞こえる・耳にする他動詞です。',
      mistake:'<strong>× discuss about the issue</strong><br>discuss 自体が「〜について議論する」他動詞です。<br><strong>× explain me the rule</strong><br>explain は通常 <em>explain the rule to me</em> とし、人を直接目的語にしません。',
      reading:'<p><strong>受動態の手がかり：</strong><em>The problem was discussed.</em> は可能ですが、<em>The problem was arrived.</em> は不可です。受動態にできる名詞は、能動文で目的語だった可能性が高いと分かります。</p><p><strong>句動詞：</strong>look for、deal with、depend on の前置詞は意味の一部です。単独の動詞だけで訳さず、まとまりで目的語との関係を読みます。</p>',
      examples:[['We discussed the proposal in detail.','discuss は proposal を直接目的語に取る。'],['The train arrived at the station on time.','arrive の後では場所を前置詞 at で導く。']]
    },
    'verb-patterns-complement': {
      meaning:'補語は、主語または目的語が「何であるか」「どのような状態か」を説明する要素です。SVC では C が S を説明し、SVOC では C が O を説明します。目的語と補語の間に「O は C である／O が C になる」という関係を見つけられるかが核心です。<br><br><em>The news made her happy.</em> では her = happy です。補語は名詞・形容詞・to不定詞・分詞など多様な形を取るため、品詞よりも「誰を説明しているか」で判断します。',
      structure:'<p><strong>文型の骨組み：</strong>SVC は be / become / remain などの後で主語を説明し、SVOC は make / find / keep / call / elect などの後で目的語を説明します。</p><ol><li>動詞の後に名詞または形容詞があるとき、O = C または S = C が成立するかを試す。</li><li>make O do、ask O to do のように動詞形が来る場合も、O がその行為をする関係を確認する。</li><li>受動態にしたとき C が主語を説明し続けるかを見る。</li></ol>',
      contrast:'<strong>make O do / make O C：</strong><em>make him work</em> は him が work する、<em>make him happy</em> は him が happy になる関係です。<strong>find O C</strong> は「O が C だと分かる」、<strong>keep O C</strong> は「O を C のままにする」を表します。',
      mistake:'<strong>× They made him to leave.</strong><br>make の能動文では原形不定詞を使います。<br><strong>× The news made happy her.</strong><br>目的語 her の直後に、その説明 happy を置きます。',
      reading:'<p><strong>受動態との関係：</strong><em>They elected her president.</em> は受動態で <em>She was elected president.</em> となります。president が主語 She を説明することから、SVOC の構造が確認できます。</p><p><strong>知覚動詞：</strong>see / hear + O + do は動作全体、see / hear + O + doing は進行中の一場面を捉える傾向があります。</p>',
      examples:[['The committee elected her president.','her = president が成り立つ SVOC。'],['The sky became dark before the storm.','dark は主語 sky の状態を説明する SVC の補語。']]
    },
    'tenses-present-simple': {
      meaning:'現在形は「今この瞬間」を切り取る時制ではありません。習慣、反復する行為、一般的事実、変わりにくい状態、時刻表で決まった予定を、時間の幅を持つものとして表します。<br><br><em>I work from home.</em> は「今まさに働いている」ではなく、普段の勤務形態を述べます。進行中の行為なら [[tenses-progressive|進行形]]、過去から現在まで続く期間なら [[tenses-present-perfect|現在完了]]との対比が必要です。',
      structure:'<p><strong>現在形の五用法：</strong>習慣、一般的事実、状態、時刻表、物語・解説の現在です。</p><ol><li>every day / usually / often があれば習慣を疑う。</li><li>know、belong、need、contain など状態動詞なら、進行中でも現在形になりやすい。</li><li>train leaves at six のような公式予定は、未来のことでも現在形が使える。</li></ol>',
      contrast:'<strong>I work / I am working：</strong>前者は恒常的な習慣・職業、後者は一時的・進行中の活動。<strong>I live here / I have lived here for ten years：</strong>前者は現在の居住状態、後者は継続期間を現在に結び付けます。',
      mistake:'<strong>× I am knowing the answer.</strong><br>know は通常状態動詞なので現在進行形にしません。<br><strong>× The train will leave at six tomorrow.</strong><br>誤りではありませんが、時刻表どおりの予定なら現在形 <em>leaves</em> が自然です。',
      reading:'<p><strong>三人称単数の -s：</strong>主語が he / she / it または単数名詞なら、現在形の一般動詞には -s が付きます。疑問文・否定文では does がその役割を担うため、動詞は原形に戻ります。</p><p><strong>物語の現在：</strong>要約・実況・手順説明では、過去の出来事でも現在形が使われます。時制の形だけで実際の時間を決めず、ジャンルを確認します。</p>',
      examples:[['Water boils at 100 degrees Celsius.','自然科学上の一般的事実なので現在形。'],['The conference starts at nine tomorrow.','公式スケジュールによる未来の予定を現在形で表す。']]
    },
    'tenses-past-simple': {
      meaning:'[[tenses-past-simple|過去形]]は、話し手が出来事を「現在とは切り離された過去の場面」として提示するときに使います。重要なのは動作がいつ始まり終わったかよりも、叙述の基準点が現在ではなく過去に置かれていることです。<br><br>yesterday、last year、in 2020、two days ago のように完結した時点・期間が示されると、原則として過去形を使います。過去の習慣には <em>used to</em> や <em>would</em> も使えますが、状態動詞には通常 used to が安全です。',
      structure:'<p><strong>過去形の形：</strong>規則動詞は -ed、不規則動詞は固有の過去形です。疑問文・否定文では did が時制を受け持つため、本動詞は原形に戻ります。</p><ol><li>過去の時点を示す副詞句があるか確認する。</li><li>did / did not があれば、次の動詞が原形か確認する。</li><li>過去の出来事が二つある場合、先後関係を強調する必要があるかを[[tenses-past-perfect|過去完了]]と比較する。</li></ol>',
      contrast:'<strong>過去形：</strong><em>I lost my key yesterday.</em> は昨日の出来事。<strong>現在完了：</strong><em>I have lost my key.</em> は今も鍵がない結果が中心です。過去形は出来事を報告し、現在完了は現在とのつながりを残します。',
      mistake:'<strong>× I have lost my key yesterday.</strong><br>yesterday、last week、three days ago、in 2024 のような完結した過去の時点とは通常併用しません。<br><strong>× Did you saw it?</strong><br>did が過去を表すので、saw ではなく原形 see を使います。',
      reading:'<p><strong>過去の習慣：</strong><em>When I was a child, I played outside every day.</em> は反復行為。今との対比を強めるなら <em>used to play</em> を使えます。</p><p><strong>物語の時制：</strong>過去形が連続する文章では、出来事が順番に進むのが基本です。説明・背景に移ると過去進行形や過去完了が入り、時間の層が変わります。</p>',
      examples:[['We signed the contract on Monday.','署名した時点が月曜と明確なので過去形。'],['Did you see the email I sent?','did の後は動詞の原形 see。sent は email を説明する関係詞節の動詞。']]
    },
    'tenses-present-perfect': {
      meaning:'[[tenses-present-perfect|現在完了]]は have / has + 過去分詞で、過去の出来事を現在の話題として扱う形です。単なる「過去の完了」ではなく、今に残る状態・経験・期間・結果を表します。日本語では同じ「〜した」でも、英語では現在との接点を示すかどうかで過去形と使い分けます。<br><br>代表的な意味は<strong>継続・経験・完了・結果</strong>です。for / since は継続、ever / never / before は経験、already / yet / just は完了・結果の目印になります。ただし副詞だけで決めず、文全体が「今」に何を伝えているかを確認します。',
      structure:'<p><strong>形と時の範囲：</strong>have / has が現在を示し、過去分詞が過去の出来事を示します。過去の時点を明示しないか、未完結の期間内に出来事を置くのが原則です。</p><ol><li>過去の具体的な日付・yesterday があるか確認する。あれば通常は過去形。</li><li>for / since なら「いつから今まで」の継続を確認する。</li><li>already / yet / just があれば、今の完了状態・結果を読む。</li></ol>',
      contrast:'<strong>have lived here for ten years</strong> は今も住んでいる継続。<strong>lived here for ten years</strong> は、すでに住んでいない期間を述べることもあります。<strong>have gone to</strong> は行って今ここにいない、<strong>have been to</strong> は訪問経験がある、という対比も重要です。',
      mistake:'<strong>× I have seen her last week.</strong><br>last week のような完結した過去時点とは併用しません。<br><strong>× I have been living here since ten years.</strong><br>起点には since 2016、期間には for ten years を使います。',
      reading:'<p><strong>継続と進行形：</strong><em>I have lived here for ten years.</em> は安定した状態、<em>I have been living here for ten years.</em> は継続の過程・一時性を意識させることがあります。状態動詞では進行完了形を使わないこともあります。</p><p><strong>現在完了進行形：</strong>活動の継続や最近までの過程を強調するときに使います。結果だけを述べる現在完了と区別して読みます。</p>',
      examples:[['I have already sent the invoice.','請求書は今「送付済み」という結果を表す。'],['Have you ever visited Kyoto?','ever は「これまでに」。人生経験を尋ねる典型。']]
    },
    'tenses-past-perfect': {
      meaning:'[[tenses-past-perfect|過去完了]]は、過去のある基準時よりもさらに前に成立していた出来事・状態を示します。過去の場面を一度設定し、その場面から振り返って「すでに〜していた」と時間を一段下げる働きをします。<br><br>常に二つの過去形が必要なわけではありません。before / after などで順序が明白なら過去形だけでも足ります。過去完了は、先後関係を誤解なく示したいとき、回想や原因を説明するときに特に有効です。',
      structure:'<p><strong>時間の基準点を二つ置く：</strong>基準となる過去の出来事を決め、それより前の出来事に had + 過去分詞を使います。</p><ol><li>文章内の「基準となる過去」を探す。</li><li>それ以前に完了・継続していた内容だけを had + 過去分詞にする。</li><li>二つとも過去完了にして時系列を曖昧にしない。</li></ol>',
      contrast:'<strong>When we arrived, the meeting had started.</strong> は到着前に開始済み。<strong>When we arrived, the meeting started.</strong> は到着と同時に始まった可能性があります。<strong>had been doing</strong> は過去の基準時まで続いた過程を強調します。',
      mistake:'<strong>× After he had arrived, he had called me.</strong><br>二つとも過去完了にすると、どちらが先かが見えにくくなります。通常は先の出来事だけを過去完了にします。<br><strong>× I had finished yesterday.</strong><br>比較する過去の基準がなければ、通常は I finished yesterday です。',
      reading:'<p><strong>物語での役割：</strong>過去形で進む物語に過去完了が出たら、読者をさらに前の回想・背景へ戻す合図です。次に過去形へ戻れば、元の時間軸に復帰したと考えます。</p><p><strong>by the time：</strong><em>By the time S + 過去形, S had + 過去分詞</em> は「〜した時までに、すでに…していた」という定番の時間関係です。</p>',
      examples:[['She had left before I called.','電話した時点より前に出発していた。'],['By the time the guests arrived, we had prepared everything.','到着時点までに準備が済んでいた。']]
    },
    'tenses-progressive': {
      meaning:'[[tenses-progressive|進行形]]は be + -ing で、ある時点で進行中・一時的・変化の途中にある状況を切り取ります。単に「今している」だけでなく、繰り返される一時的行為や、発展途上の傾向を表すこともあります。<br><br><em>Prices are rising.</em> は今この瞬間の値上げだけでなく、価格が上昇傾向にあることを示します。always と組み合わせると、話し手のいらだち・評価を込めた反復を表すことがあります。',
      structure:'<p><strong>be 動詞が時制を担う：</strong>am / is / are studying、was / were studying、will be studying のように、be の形が時を示し、-ing が進行中の視点を作ります。</p><ol><li>基準時点が「今・当時・将来のある時」のどれかを探す。</li><li>動作を途中から眺めているか、変化の過程を表すかを確認する。</li><li>状態動詞かどうかを確認し、通常の進行形が自然かを判断する。</li></ol>',
      contrast:'<strong>I work in Tokyo.</strong> は恒常的な勤務先。<strong>I am working in Tokyo this month.</strong> は今月だけの一時的配置です。<strong>I read a book.</strong> は習慣・事実、<strong>I am reading a book.</strong> は読んでいる途中です。',
      mistake:'<strong>× I am belonging to this club.</strong><br>belong、know、understand、contain などは通常状態動詞で、進行形にしません。<br><strong>× She is always forgets.</strong><br>always と進行形なら <em>is always forgetting</em>。be の後は -ing 形です。',
      reading:'<p><strong>過去進行形：</strong>過去形が起きた出来事を前へ進めるのに対し、過去進行形はその出来事の背景・途中の場面を描きます。<em>I was walking home when it started to rain.</em> の二層を意識します。</p><p><strong>状態動詞の例外：</strong>think、have、see は意味によって進行形になれます。<em>I think</em> は意見、<em>I am thinking about</em> は検討中です。</p>',
      examples:[['Prices are rising quickly this year.','上昇という変化の途中・傾向を表す。'],['I was cooking when the phone rang.','was cooking が背景、rang が割り込んだ出来事。']]
    },
    'modals': {
      meaning:'[[modals|助動詞]]は、動作そのものではなく、その動作への話し手の判断を加えます。可能・能力・義務・許可・推量・意志などを示し、後ろには原形動詞を置きます。<br><br>同じ日本語の「〜かもしれない」でも、may は中立的可能性、might はより控えめ・仮定的、must は強い根拠に基づく推量を表すことがあります。助動詞は確率だけでなく、発話の丁寧さや責任の強さも調整します。',
      structure:'<p><strong>基本形：</strong>modal + 動詞原形。三人称単数でも -s は付かず、疑問文・否定文でも do を使いません。</p><ol><li>助動詞が義務・許可・能力・推量のどれを表すか、文脈から決める。</li><li>後ろが原形か確認する。</li><li>過去形に見える could / would / might が、実際の過去か丁寧さ・仮定かを区別する。</li></ol>',
      contrast:'<strong>must / have to：</strong>must は話し手・規則による強い必要、have to は外部事情による必要を表しやすい傾向があります。<strong>must not / do not have to：</strong>前者は「してはいけない」、後者は「する必要はない」で正反対です。',
      mistake:'<strong>× She can sings well.</strong><br>助動詞の後は原形 sing。<br><strong>× You must not to enter.</strong><br>must の後に to は不要です。<br><strong>× He will can come.</strong><br>助動詞を重ねないため、未来の能力は <em>will be able to</em> を使います。',
      reading:'<p><strong>推量の過去：</strong><em>must have done</em> は「〜したに違いない」、<em>may have done</em> は「〜したかもしれない」、<em>cannot have done</em> は「〜したはずがない」です。完了形が付くことで、推量の対象が過去へ移ります。</p><p><strong>丁寧さ：</strong><em>Could you ...?</em> と <em>Would you ...?</em> は過去の依頼ではなく、直接性を弱めた依頼です。</p>',
      examples:[['You must wear a helmet in this area.','規則による強い義務を表す。'],['She may have missed the train.','過去の出来事について控えめに推量する。']]
    },
    'passive-voice': {
      meaning:'[[passive-voice|受動態]]は、動作を受ける側や結果として生じた状態を主語にして、情報の焦点を組み替える表現です。誰がしたかより「何が処理されたか」「何が利用できる状態か」を伝えたいときに有効です。事務連絡・研究報告・ニュースでは行為者が不明、不要、一般人であることが多く、受動態が自然になります。<br><br>形は be + [[participles|過去分詞]] で、時制・助動詞・完了は be 側に現れます。<em>was approved</em>、<em>has been approved</em>、<em>will be approved</em> を一つの系列として読むと、複雑な形でも中心が見えます。',
      structure:'<p><strong>能動文からの変換：</strong>能動文の目的語を主語へ移し、動詞を be + 過去分詞にします。元の主語は必要な場合だけ by句で示します。</p><ol><li>過去分詞の前にある be / been / being を探し、時制を判定する。</li><li>主語が動作をする側か、受ける側かを確認する。</li><li>by句がなければ、行為者を特定しない意図があるかを考える。</li></ol>',
      contrast:'<strong>受動態と形容詞：</strong><em>The door was closed.</em> は「誰かが閉めた」という出来事にも「閉まっていた」という状態にもなり得ます。<em>was being closed</em> なら進行中の動作、<em>has been closed</em> なら完了した動作が明確です。<strong>get + 過去分詞</strong> は変化・出来事を強調する口語的な受動表現です。',
      mistake:'<strong>× The report was completed by yesterday.</strong><br>by yesterday は「昨日までに」なので、過去の基準があれば <em>had been completed</em>、単に昨日完了なら <em>was completed yesterday</em> を選びます。<br><strong>× The accident was happened.</strong><br>happen は自動詞で目的語を取らないため、通常受動態にできません。',
      reading:'<p><strong>二重目的語：</strong><em>They gave me a prize.</em> は <em>I was given a prize.</em> と <em>A prize was given to me.</em> の二通りに受動化できます。どちらを主題にするかで選びます。</p><p><strong>受動態を避ける場面：</strong>行為者が重要で責任の所在を明確にしたいときは、能動態の方が明快です。英語の受動態は「丁寧な言い換え」ではなく、情報構造の選択です。</p>',
      examples:[['The application will be reviewed within five days.','will be + 過去分詞。誰が審査するかより申請書の処理予定が焦点。'],['All seats have been reserved.','現在完了の受動態。今は全席が予約済みという状態。']]
    },
    'relative-clauses': {
      meaning:'[[relative-clauses|関係詞節]]は、名詞の後ろに節を置いて、その名詞が誰・何・どこ・いつなのかを詳しく示す仕組みです。文を二つに分ければ理解しやすくなります。<em>The book that I bought was expensive.</em> は「その本は高価だった」+「私はその本を買った」です。<br><br>最重要の作業は、関係詞の後ろの節で何が欠けているかを確かめることです。主語・目的語が欠けていれば関係代名詞、場所・時・理由を補えば関係副詞を選びます。',
      structure:'<p><strong>先行詞 + 関係詞 + 不完全／完全な節：</strong>先行詞をいったん関係詞節の空所へ戻してみると、役割が分かります。</p><ol><li>先行詞が人・物・場所・時のどれかを確認する。</li><li>関係詞の後の節で、主語または目的語が欠けるなら who / which / that を考える。</li><li>節が S + V として完結していれば、where / when / why などの関係副詞を考える。</li></ol>',
      contrast:'<strong>限定用法と非制限用法：</strong><em>The students who studied passed.</em> は勉強した学生に限定します。<em>The students, who studied hard, passed.</em> は学生全体への補足で、コンマが意味を変えます。that は通常、コンマ付きの非制限用法には使いません。',
      mistake:'<strong>× the book which I bought it</strong><br>which が目的語の役割をしているので it は重複します。<br><strong>× the town which I live</strong><br>live の後には場所を導く語が必要です。<em>the town where I live</em> または <em>the town which I live in</em> とします。',
      reading:'<p><strong>長い修飾をほどく：</strong>名詞の直後から関係詞節の終わりまでを一つのかたまりとして括り、先行詞に戻ってから主節を読みます。英文の主語と動詞が遠く離れる最大の原因の一つです。</p><p><strong>省略：</strong>目的格の that / which / who は、限定用法では省略できることがあります。<em>The book I bought</em> のように関係詞が見えなくても、節内の目的語の欠落を手がかりにします。</p>',
      examples:[['The person who called you is my manager.','who が called の主語。関係詞節内では person に相当する主語が欠けている。'],['This is the office where we held the meeting.','where は場所を表し、we held the meeting は SVO として完結している。']]
    },
    'conditionals': {
      meaning:'[[conditionals|条件文・仮定法]]は、条件が現実的か、事実から距離を取った仮定か、過去に反する想像かによって形を変えます。英語の過去形は常に「過去の時」を意味するのではなく、現実からの心理的距離を表すことがあります。<br><br>実現可能な条件は <em>If it rains, we will stay home.</em>、現在の事実に反する仮定は <em>If I were you, I would ...</em>、過去の事実に反する仮定は <em>If I had known, I would have ...</em> です。時間と現実性を分けて考えるのがコツです。',
      structure:'<p><strong>条件節と主節を別々に読む：</strong>if節が条件、主節がその条件下での帰結です。まず if節の時制、次に主節の助動詞形を確認します。</p><ol><li>現実的な未来なら If + 現在形、will + 原形。</li><li>現在の非現実なら If + 過去形、would + 原形。</li><li>過去の非現実なら If + had + 過去分詞、would have + 過去分詞。</li></ol>',
      contrast:'<strong>If it rains tomorrow, ...</strong> は起こり得る予測。<strong>If it rained tomorrow, ...</strong> は起こりにくさ・仮定的な距離を含みます。<strong>unless</strong> は if ... not に近いですが、二重否定にならないよう注意します。',
      mistake:'<strong>× If I would have time, ...</strong><br>通常の if節には would を置きません。would は主節に置きます。<br><strong>× If I was you, ...</strong><br>口語では聞かれますが、仮定法では定型的に <em>If I were you</em> が標準です。',
      reading:'<p><strong>混合仮定：</strong><em>If I had taken the job, I would live in London now.</em> は過去の選択が現在の状態に及ぼす仮定です。if節と主節が指す時間が異なることがあります。</p><p><strong>倒置：</strong><em>Had I known, ...</em> は <em>If I had known, ...</em> の if を省いた硬い表現です。[[emphasis-and-inversion|倒置]]として見抜きます。</p>',
      examples:[['If I were you, I would accept the offer.','現在の事実に反する仮定。were は主語にかかわらず使える。'],['If she had studied, she would have passed.','過去の事実に反する仮定。合格しなかったことを含意する。']]
    },
    'participles': {
      meaning:'[[participles|分詞]]は動詞由来の形を使って、名詞の性質・状態・動作との関係をコンパクトに表します。現在分詞 -ing は原則として能動的・進行的な関係、過去分詞は受動的・完了後の状態を表します。<br><br><em>a growing market</em> は「成長している市場」、<em>a broken window</em> は「壊された／壊れた窓」です。ただし過去分詞は受動だけでなく、<em>a fallen leaf</em> のように自動詞の完了結果も表せます。',
      structure:'<p><strong>名詞を修飾する位置：</strong>短い分詞は名詞の前、説明が長い分詞句は名詞の後ろに置くことが多いです。</p><ol><li>-ing なら、その名詞が動作をしている側か確認する。</li><li>過去分詞なら、その名詞が動作を受けたか、動作を終えた状態か確認する。</li><li>名詞の後ろの分詞句は、[[relative-clauses|関係詞節]]を縮めた形かを考える。</li></ol>',
      contrast:'<strong>boring / bored：</strong>boring は退屈させる性質、bored は退屈している状態。<strong>rising / risen：</strong>rising prices は上昇中の価格、risen prices は上昇した後の価格です。動作との時間関係を区別します。',
      mistake:'<strong>× a breaking window</strong><br>「割れた窓」なら通常 <em>a broken window</em>。breaking は割れている途中の窓という特殊な意味になります。<br><strong>× I am interesting.</strong><br>人の感情なら通常 <em>I am interested.</em> を使います。',
      reading:'<p><strong>後置分詞：</strong><em>The people waiting outside</em> は <em>the people who are waiting outside</em>、<em>the documents submitted yesterday</em> は <em>the documents that were submitted yesterday</em> に近い形です。</p><p><strong>受動態との見分け：</strong>be + 過去分詞が文の述語なら受動態・状態、名詞を修飾していれば分詞です。どの名詞を説明しているかから判断します。</p>',
      examples:[['The growing market attracts investors.','growing は market が成長する能動的関係を表す。'],['The documents submitted yesterday are being reviewed.','submitted yesterday は documents を後ろから修飾する過去分詞句。']]
    },
    'participial-clauses': {
      meaning:'[[participial-clauses|分詞構文]]は、接続詞を含む副詞節を短くして、主節に時間・理由・条件・付帯状況を添える表現です。文頭の -ing や過去分詞を見たら、単なる名詞修飾ではなく、主節全体にどういう関係を加えているかを考えます。<br><br>最も重要な原則は、分詞構文の意味上の主語が原則として主節の主語と一致することです。<em>Walking home, I met Ken.</em> なら、歩いていたのも会ったのも I です。',
      structure:'<p><strong>省略された副詞節を復元する：</strong>接続詞・主語・be動詞などが省略されていることがあります。文脈に合う接続詞を補ってみます。</p><ol><li>分詞構文の直後に来る主節の主語を確認する。</li><li>when / because / if / while / although のどれを補うと自然かを考える。</li><li>過去分詞で始まる場合は、主節主語がその動作を受ける関係か確認する。</li></ol>',
      contrast:'<strong>Seeing the sign, I stopped.</strong> は「標識を見て」。<strong>Seen from the hill, the town looks small.</strong> は「丘から見ると」で、town が seen の受け手です。<strong>Having finished</strong> は主節より前に完了したことを明示します。',
      mistake:'<strong>× Walking down the street, the trees looked beautiful.</strong><br>歩いていたのは trees になってしまう懸垂分詞です。<em>Walking down the street, I found the trees beautiful.</em> のように主語を合わせます。',
      reading:'<p><strong>独立分詞構文：</strong><em>Weather permitting, ...</em> や <em>All things considered, ...</em> のように、分詞構文側に独自の主語を持つ定型表現もあります。原則の例外としてまとまりで覚えます。</p><p><strong>接続詞を残す形：</strong><em>While waiting for the bus</em> のように接続詞を残すと、時間・譲歩の意味がより明確になります。</p>',
      examples:[['Walking to work, I saw John.','Walking の意味上の主語は主節の I。'],['Based on the report, we changed the plan.','Based on は「報告書に基づいて」という過去分詞由来の定型句。']]
    },
    'conjunctions': {
      meaning:'[[conjunctions|接続詞]]は、語と語ではなく、原則として「主語 + 動詞」を含む節どうしを結びます。理由・譲歩・条件・時・結果といった論理関係を明示するため、長い英文を正確に読むうえで重要です。<br><br>従属接続詞 because、although、if、when の後には節が続きます。and / but / or のような等位接続詞は、文法的に同じ働きをする要素を対等に結びます。どの単位を結んでいるかを確認します。',
      structure:'<p><strong>接続詞の後ろを確認する：</strong>接続詞の直後に主語と動詞があれば節、名詞だけなら[[prepositions|前置詞]]の可能性が高いです。</p><ol><li>接続詞が導く節の始まりと終わりを括る。</li><li>主節との関係が理由・譲歩・条件・時間のどれかを決める。</li><li>文頭の従属節の後には、通常コンマで主節との境目を示す。</li></ol>',
      contrast:'<strong>because / because of：</strong>because + 節、because of + 名詞。<strong>although / despite：</strong>although + 節、despite / in spite of + 名詞・動名詞。<strong>so / because：</strong>so は結果を導き、because は理由を導きます。',
      mistake:'<strong>× Because of it was raining, we stayed home.</strong><br>was raining を含む節なので because を使います。<br><strong>× Although but he was tired, ...</strong><br>although 自体が譲歩を示すため、but を重ねません。',
      reading:'<p><strong>接続詞の省略・倒置：</strong>硬い文体では <em>Should you need help, ...</em> のように if が省略されることがあります。節の語順が疑問文型でも、質問ではなく条件を表す場合があります。</p><p><strong>名詞節の that：</strong>that は「〜ということ」を導くこともあります。関係代名詞 that と区別するには、that の後の節に欠けた要素があるかを確認します。</p>',
      examples:[['Although it was late, we continued the discussion.','although が譲歩の節を導き、主節との対比を作る。'],['We stayed inside because it was raining.','because の後には S + V を備えた理由の節が来る。']]
    },
    'prepositions': {
      meaning:'[[prepositions|前置詞]]は、名詞句をほかの語句へ結び付け、場所・時間・方向・原因・手段・抽象的関係を示します。日本語の助詞に近い働きをしますが、英語では動詞や形容詞と結び付く慣用的な組み合わせとして覚える必要があります。<br><br>前置詞の後ろには名詞、代名詞、または動名詞が来ます。<em>to</em> は不定詞の印にも前置詞にもなるため、後ろが原形動詞か名詞相当語かを必ず確認します。',
      structure:'<p><strong>前置詞句：</strong>前置詞 + 名詞句のまとまりが、動詞・名詞・形容詞を修飾します。長い文では前置詞句を一度括って骨格から外すと主語と動詞が見えます。</p><ol><li>前置詞の後ろが名詞相当語句か確認する。</li><li>その前置詞句が、どの動詞・名詞・形容詞にかかるかを決める。</li><li>動詞・形容詞と固定で結ぶ前置詞か、場所・時間の自由な情報かを区別する。</li></ol>',
      contrast:'<strong>in / on / at：</strong>in は空間・期間の内部、on は表面・曜日、at は点としての場所・時刻を捉えるのが基本です。<strong>by / until：</strong>by は期限までに完了、until はその時点まで継続を表します。',
      mistake:'<strong>× She is good at to speak English.</strong><br>at は前置詞なので動詞なら speaking。<br><strong>× I am married with him.</strong><br>married は通常 <em>married to</em>。前置詞は日本語訳ではなく語の結び付きで覚えます。',
      reading:'<p><strong>to の判定：</strong><em>plan to leave</em> は to不定詞で後ろは原形。<em>look forward to meeting</em> は to が前置詞で後ろは動名詞です。直前の語がどの型を取るかから判断します。</p><p><strong>句動詞：</strong>depend on、apply for、be responsible for の前置詞は意味の中心です。前置詞だけを直訳せず、まとまりを一語の語彙として扱います。</p>',
      examples:[['He is responsible for managing the budget.','for の後なので managing。be responsible for を一まとまりで覚える。'],['The meeting starts at nine on Monday.','at は時刻、on は曜日。時間を点・面として捉える違い。']]
    },
    'comparisons': {
      meaning:'[[comparisons|比較]]は、二つ以上の対象について程度・量・順序を比べる表現です。比較級・最上級だけでなく、as ... as、less、the 比較級 ..., the 比較級 ...、倍数表現など多様な形があります。<br><br>比較で最も大切なのは、何と何を同じ観点で比べているかです。比較対象の種類や文法上の形がそろっていないと、意味が不自然になります。than 以下は省略されることもあるため、補われた比較対象を文脈から復元します。',
      structure:'<p><strong>比較の骨組み：</strong>比較級 + than、as + 原級 + as、the + 最上級 + 範囲 を基本形として認識します。</p><ol><li>比較される性質・量を表す形容詞または副詞を探す。</li><li>than / as / in / of の後ろにある比較対象・範囲を確認する。</li><li>主語・目的語など、同じ役割どうしが比較されているか確認する。</li></ol>',
      contrast:'<strong>more / -er：</strong>短い語は faster、長い語は more efficient が基本ですが、more careful のような例外もあります。<strong>fewer / less：</strong>数えられる複数名詞には fewer、不可算名詞には less を使います。',
      mistake:'<strong>× This car is more faster.</strong><br>比較級を二重にしません。<em>faster</em> または <em>more fast</em> ではなく前者が自然です。<br><strong>× He is the taller in the class.</strong><br>最上級は通常 <em>the tallest</em>。範囲を示す in the class も必要です。',
      reading:'<p><strong>as ... as：</strong>否定では <em>not as / so ... as</em> が「〜ほど…でない」。<em>as many as</em> は数、<em>as much as</em> は量を比べます。</p><p><strong>the 比較級, the 比較級：</strong><em>The more you practice, the better you become.</em> は「練習すればするほど、上達する」。二つの変化の相関を表します。</p>',
      examples:[['This method is more efficient than the old one.','method と old one を同じ効率の観点で比較する。'],['The more carefully you read, the fewer mistakes you make.','carefully は読み方、fewer は可算名詞 mistakes の数を比べる。']]
    },
    'questions-and-negatives': {
      meaning:'[[questions-and-negatives|疑問文・否定文]]では、文の時制・肯定否定を担う「操作語」を文頭へ出す、または not を付けます。be動詞・助動詞があればそれを使い、一般動詞しかなければ do / does / did を補います。<br><br>英語では語順が情報の役割を示すため、疑問文でも主語を尋ねる場合と目的語・場所などを尋ねる場合で形が異なります。do を置くかどうかは、疑問詞が文中で何の役割をしているかで決まります。',
      structure:'<p><strong>操作語を探す：</strong>be、can、will、have などがあれば前へ出し、なければ do を置きます。</p><ol><li>文の時制を担う語を一つ決める。</li><li>一般動詞なら do / does / did を選び、本動詞を原形に戻す。</li><li>who / what が主語そのものなら、通常 do を置かず語順も変えない。</li></ol>',
      contrast:'<strong>Who called you?</strong> は who が主語なので did は不要。<strong>Who did you call?</strong> は who が目的語なので did が必要です。<strong>not ... any</strong> と <strong>no</strong> は似ていますが、二重否定を避けます。',
      mistake:'<strong>× Why did he went home?</strong><br>did が過去を担うので go は原形です。<br><strong>× Who did call you?</strong><br>通常は <em>Who called you?</em>。did を入れると「いったい誰が」と強調する特殊な形になります。',
      reading:'<p><strong>付加疑問：</strong><em>You are coming, are not you?</em> のように、前半が肯定なら後半は否定、前半が否定なら後半は肯定が基本です。相手の同意を求める機能を持ちます。</p><p><strong>否定の範囲：</strong><em>All students did not pass.</em> は「全員が合格したわけではない」。<em>Not all students passed.</em> のように、not がどこまで否定するかを読み分けます。</p>',
      examples:[['Why did the client cancel the order?','did が過去を示すため cancel は原形。'],['Who sent this email?','who が主語なので、疑問文でも sent の前に did を置かない。']]
    },
    'reported-speech': {
      meaning:'[[reported-speech|間接話法]]は、他人の発言・質問・依頼を、引用符を使わず自分の文の一部として伝える表現です。発言内容を誰がいつの立場から伝えるかによって、時制・代名詞・指示語・時を表す語が変わることがあります。<br><br>過去の伝達動詞 said / told の後では、内容節の時制を一段過去へずらす「時制の一致」が起こりやすいですが、今も真である事実・普遍的真理では必須ではありません。機械的に変換せず、発話時と報告時の二つの視点を考えます。',
      structure:'<p><strong>発言・質問・依頼で型を分ける：</strong>say (that) S + V、tell + 人 + (that) S + V、ask + if / whether S + V、tell / ask + 人 + to do が基本です。</p><ol><li>元の発話が平叙文・疑問文・命令文のどれかを判定する。</li><li>伝達動詞が say / tell / ask のどれかで、必要な目的語を確認する。</li><li>代名詞・時・場所の語を報告者の視点へ置き換える。</li></ol>',
      contrast:'<strong>say / tell：</strong>say は内容を直接目的語に取り、tell は通常人を直接目的語に取ります。<em>say to me</em> は可能でも、基本は <em>tell me</em>。<strong>ask if / whether</strong> は Yes / No 疑問、疑問詞がある質問は疑問詞を残します。',
      mistake:'<strong>× She told that she was busy.</strong><br>tell の後には通常人が必要です。<em>She told me that ...</em> または <em>She said that ...</em>。<br><strong>× He asked me where was I going.</strong><br>間接疑問では平叙文語順にして <em>where I was going</em>。',
      reading:'<p><strong>時制の後退：</strong>直接話法の <em>I am tired</em> が、過去の報告では <em>She said that she was tired</em> になりやすい形です。ただし今も疲れていると強調する文脈なら is もあり得ます。</p><p><strong>指示語の変化：</strong>now → then、today → that day、here → there のように、報告時の視点へ移す場合があります。文脈が同じ場所・時なら必ずしも変えません。</p>',
      examples:[['She said that she was busy.','said が過去なので、元の I am busy が was へ後退している。'],['He asked whether I was ready.','Yes / No 疑問を whether で内容節にし、語順を平叙文に戻す。']]
    },
    'subjunctive': {
      meaning:'[[subjunctive|仮定法現在・要求表現]]は、要求・提案・命令・必要性・重要性を表す語の後で、that節の動詞を原形にする形式です。事実を述べる直説法ではなく、「そうあるべきだ」「そうするよう求める」という非現実的・規範的な内容を示します。<br><br>suggest、demand、recommend、insist や、essential、important、necessary などがきっかけになります。アメリカ英語では原形を使う仮定法現在、イギリス英語では should + 原形が好まれることがあります。',
      structure:'<p><strong>trigger + that + S + 原形：</strong>that節の主語が三人称単数でも動詞に -s を付けず、be は be のままです。</p><ol><li>主節に要求・提案・必要性を表す語があるか確認する。</li><li>that節の動詞が原形か、should + 原形かを確認する。</li><li>時制ではなく「実現を求める内容」を表す形だと捉える。</li></ol>',
      contrast:'<strong>suggest that S do</strong> は「Sがするよう提案する」。<strong>suggest that S does</strong> は通常この意味では不自然です。<strong>It is essential that S be informed.</strong> の be は受動態の原形です。',
      mistake:'<strong>× They suggested that he takes a break.</strong><br>仮定法現在では take と原形にします。<br><strong>× I suggest him to take a break.</strong><br>suggest は通常 <em>suggest that he take</em> または <em>suggest taking</em> を使います。',
      reading:'<p><strong>仮定法過去との違い：</strong>仮定法現在は要求・必要性、仮定法過去は現在の事実に反する仮定を表します。名前に「現在」とあっても、現在時制の意味だけを示すわけではありません。</p><p><strong>should の省略：</strong>イギリス英語では <em>It is important that he should be informed.</em> が使われます。should を見ても義務の通常用法だけで解釈しないようにします。</p>',
      examples:[['They suggested that he take a break.','suggest の後の that節で take は原形。'],['It is essential that every member be informed.','be informed は「知らされること」の受動態原形。']]
    },
    'emphasis-and-inversion': {
      meaning:'[[emphasis-and-inversion|強調・倒置]]は、通常の語順を意図的に変え、否定・限定・対比・焦点を際立たせる表現です。会話より文章語・スピーチで目立ちますが、英文読解では文頭に出た語句に引かれて主語と動詞を取り違えないことが重要です。<br><br>文頭の否定語句に伴う倒置、It is / was ... that ... の強調構文、do を使う動詞の強調が代表的です。形を知るだけでなく「何をほかの選択肢から際立たせているか」を読むことで意味が明確になります。',
      structure:'<p><strong>否定語句の前置と倒置：</strong>Never、Rarely、Only then、Not until などが文頭に来ると、助動詞・be・have が主語の前へ出ることがあります。</p><ol><li>文頭の副詞句が否定・限定を表すか確認する。</li><li>その後の助動詞 + 主語 + 動詞原形／過去分詞を、疑問文ではなく倒置として読む。</li><li>It is / was A that ... なら、A が焦点化された要素だと確認する。</li></ol>',
      contrast:'<strong>Never have I seen ...</strong> は現在完了の倒置。<strong>I have never seen ...</strong> と基本内容は近いですが、前者は「一度もない」を強く前面に出します。<strong>It was Ken that called me.</strong> は「電話したのはケンだ」で、Ken を対比的に強調します。',
      mistake:'<strong>× Never I have seen such a view.</strong><br>文頭の否定語句に伴い、have を主語 I の前へ出します。<br><strong>× It was in Tokyo where I met her.</strong><br>強調構文は通常 <em>It was in Tokyo that I met her.</em>。where を使う関係詞節とは別構造です。',
      reading:'<p><strong>only の倒置：</strong><em>Only after the meeting did I understand.</em> は「会議の後になって初めて理解した」。only が修飾する条件・時点を先に確定してから主節を読みます。</p><p><strong>do 強調：</strong><em>I do appreciate your help.</em> は通常語順のまま do を置き、「本当に感謝している」と肯定を強めます。疑問・否定の do と区別します。</p>',
      examples:[['Never have I seen such a view.','never が文頭に出たため、have が主語 I の前に倒置する。'],['It was Ken that called me.','Ken を焦点化する強調構文。that 以下は残りの情報を述べる。']]
    }
  };
  Object.entries(textbookDetail).forEach(([id, entry]) => {
    detail[id] = { ...(detail[id] || {}), ...entry };
  });
  const advancedTopics = {
    'articles-and-determiners': {title:'冠詞・限定詞', category:'名詞のしくみ', lead:'冠詞・限定詞は、名詞が指す範囲を決めます。a / the だけでなく、this、my、some、each、every も同じ位置で働きます。', pattern:'a / the / this / my / some + noun', point:'名詞を使う前に「単数か」「数えられるか」「聞き手が特定できるか」を順に判断します。', example:['I need some information about the course.','その講座についての情報がいくらか必要です。'], related:['parts-of-speech-nouns','quantifiers','term-determiner']},
    'quantifiers': {title:'数量表現', category:'名詞のしくみ', lead:'数量表現は、数えられる名詞・数えられない名詞・両方に使える表現を区別する章です。many / much、few / little、each / every の違いを扱います。', pattern:'many books / much time / a few books / a little time', point:'名詞の可算性を先に決めると、数量表現の選択が安定します。', example:['Only a few students understood the rule.','その規則を理解した生徒はほんの少数だった。'], related:['parts-of-speech-nouns','articles-and-determiners','comparisons']},
    'subject-verb-agreement': {title:'主語と動詞の一致', category:'文の骨格', lead:'主語と動詞の一致では、意味上の近い名詞ではなく、文の中心となる主語に動詞を合わせます。長い主語や集合名詞で誤りやすい項目です。', pattern:'The list of items is ... / Neither A nor B is ...', point:'of句・関係詞節などの修飾を外し、主語の中心語を見つけてから動詞を決めます。', example:['The list of required documents is online.','必要書類の一覧はオンラインにある。'], related:['tenses-present-simple','relative-clauses','term-subject']},
    'infinitives-functions': {title:'不定詞の用法', category:'動詞の形', lead:'to不定詞は動詞の後ろだけでなく、名詞・形容詞・副詞のように働きます。名詞用法・形容詞用法・副詞用法を、文中での役割から見分けます。', pattern:'To learn is ... / a book to read / came to help', point:'to + 原形を見たら、直前の語ではなく文全体で何を修飾・補っているかを確認します。', example:['She studied hard to pass the exam.','彼女は試験に合格するために一生懸命勉強した。'], related:['verb-patterns-gerund-infinitive','verb-patterns-complement','prepositions']},
    'noun-clauses': {title:'名詞節', category:'節・修飾', lead:'名詞節は、that・whether・疑問詞で始まり、文の主語・目的語・補語になる節です。節全体を一つの「こと」として扱います。', pattern:'I know that ... / Whether ... is ... / what S + V', point:'名詞節の中は疑問文ではなく、原則として主語 + 動詞の平叙文語順です。', example:['What she said surprised everyone.','彼女が言ったことは皆を驚かせた。'], related:['reported-speech','questions-and-negatives','conjunctions']},
    'adverbial-clauses': {title:'副詞節', category:'節・修飾', lead:'副詞節は、時・理由・条件・譲歩・目的などを表し、主節の出来事に背景や条件を加えます。接続詞ごとの論理関係を読む章です。', pattern:'when S + V / because S + V / if S + V', point:'副詞節では未来のことでも現在形を使うことが多い点に注意します。', example:['When the meeting ends, I will call you.','会議が終わったら、あなたに電話します。'], related:['conjunctions','conditionals','participial-clauses']},
    'word-order-and-focus': {title:'語順・焦点', category:'文の骨格', lead:'英語は語順で主語・動詞・目的語・修飾語の役割を示します。語順を崩すときは、強調・対比・情報の新旧といった理由があります。', pattern:'S + V + O + M / It is A that ... / Only then did ...', point:'長い文では、主語と述語を先に確定し、修飾語句を後から戻すと構造が見えます。', example:['Only after the meeting did I understand the problem.','会議の後になって初めて、その問題を理解した。'], related:['emphasis-and-inversion','questions-and-negatives','term-predicate']},
    'phrasal-verbs-and-collocations': {title:'句動詞・コロケーション', category:'重要語句', lead:'句動詞とコロケーションは、単語を一語ずつ訳すだけでは読めない重要語句です。動詞・前置詞・副詞の結び付きと、自然な語の組み合わせを扱います。', pattern:'look up / put off / depend on / make a decision', point:'前置詞や副詞を取り除かず、まとまり全体で意味と目的語の位置を覚えます。', example:['We put off the meeting because of the storm.','嵐のため、私たちは会議を延期した。'], related:['prepositions','verb-patterns-transitive-intransitive','term-phrasal-verb','term-collocation']}
  };
  const advancedDetail = {
    'articles-and-determiners': {meaning:'[[term-determiner|限定詞]]は、名詞が指す対象を聞き手にどう紹介するかを決めます。<strong>a / an</strong> は多数の中の一つ・初出、<strong>the</strong> は文脈・共有知識・後ろからの修飾によって特定できるものを示します。this / that、my / your、some / any も同じ限定詞の位置を占めるため、通常は重ねて置きません。<br><br>冠詞は日本語に一対一で対応しません。「その」と訳せるかではなく、聞き手がどの名詞か同定できるかで判断します。一般論の複数形・不可算名詞では冠詞を置かないことがあります。',structure:'<p><strong>限定詞の位置：</strong>限定詞は名詞句の先頭に来ます。<em>all the books</em> のように前置限定詞が加わる場合を除き、a と my、the と this のような中心限定詞は同時に置きません。</p><ol><li>中心名詞が単数可算か、複数か、不可算かを決める。</li><li>初出・不特定なら a / an、既出・特定可能なら the を検討する。</li><li>所有者・指示・数量を示すなら my / this / some などを選び、冠詞と重ねない。</li></ol>',contrast:'<strong>the + 最上級・序数：</strong>the best、the first のように、文脈上一つに定まるものには the が自然です。<strong>go to school / go to the school：</strong>前者は「学ぶ目的で登校する」という制度的意味、後者は特定の校舎へ行く意味になりやすいです。',mistake:'<strong>× the my book</strong><br>my が限定詞なので通常 the を重ねません。<br><strong>× I like the music.</strong><br>音楽一般なら <em>I like music.</em>。特定の音楽を指すときだけ the を使います。',reading:'<p><strong>初出と再登場：</strong>文章では a researcher が次に the researcher へ変わることで、読者が追うべき中心人物・物が示されます。冠詞の変化を追うと指示対象を見失いません。</p><p><strong>抽象名詞：</strong>life、nature、society のような抽象名詞も、一般概念なら無冠詞、特定の側面・状況なら the を取ることがあります。</p>',examples:[['I need some information about the course.','information は不可算名詞。some は量を示し、the course は特定の講座を指す。'],['A student asked a question, and the teacher answered it.','初出は a、既出の student / question / teacher は文脈上特定できるので the。']]},
    'quantifiers': {meaning:'数量表現は、名詞の可算性と量の感じ方を組み合わせて選びます。<strong>many / few</strong> は可算複数名詞、<strong>much / little</strong> は不可算名詞、<strong>some / any / a lot of</strong> は両方に使えます。<br><br>few と a few、little と a little は冠詞の有無で話し手の評価が変わります。few / little は「ほとんどない」という不足感、a few / a little は「少しはある」という肯定的な量を表します。',structure:'<p><strong>名詞の種類から選ぶ：</strong>quantity word + noun を見たら、名詞が複数可算か不可算かを確認します。</p><ol><li>books のように数えられる複数なら many / few / fewer。</li><li>time や information のように不可算なら much / little / less。</li><li>each は一つ一つ、every は集合全体を見渡すが、どちらも通常は単数名詞を取る。</li></ol>',contrast:'<strong>each / every：</strong>each は個々への視線が強く、二つにも使えます。every は三つ以上の集合を一括して捉えやすい語です。<strong>all / whole：</strong>all the day、the whole day のように語順が異なります。',mistake:'<strong>× much books</strong><br>books は可算複数なので many books。<br><strong>× each students</strong><br>each の後は通常単数名詞で <em>each student</em>。',reading:'<p><strong>限定の範囲：</strong>not many と many not は意味が異なります。数量表現が否定・比較のどこに置かれているかで、どの程度を否定しているかを判断します。</p><p><strong>more than / less than：</strong>数値の比較では、than 以下が比較対象なのか基準値なのかを確認します。</p>',examples:[['Only a few students understood the rule.','a few は少数ながら「理解した生徒がいる」という含み。'],['There is little time left.','little は時間がほとんど残っていないという不足感。']]},
    'subject-verb-agreement': {meaning:'主語と動詞の一致は、動詞を最も近い名詞に合わせる規則ではありません。[[term-subject|主語]]の中心語が単数か複数かに合わせます。主語の後ろに of句・前置詞句・[[relative-clauses|関係詞節]]が続くと、近い名詞に引かれて誤りやすくなります。<br><br><em>The list of items is</em> では中心語は list なので is です。news、mathematics のように -s で終わっても単数扱いの名詞、police のように複数扱いの名詞もあります。',structure:'<p><strong>主語の中心語を取り出す：</strong>動詞の前の長い名詞句から、of句・前置詞句・挿入をいったん外します。</p><ol><li>動詞に対応する主語句全体を探す。</li><li>中心名詞を一語で確定する。</li><li>each / every / neither / either、集合名詞、数量表現の一致規則を確認する。</li></ol>',contrast:'<strong>A number of + 複数名詞</strong> は複数動詞、<strong>The number of + 複数名詞</strong> は number が中心なので単数動詞。<strong>Neither A nor B</strong> は動詞を近い方の主語に合わせる用法が一般的です。',mistake:'<strong>× The list of items are online.</strong><br>中心語 list が単数なので is。<br><strong>× Each of the students are ready.</strong><br>each が中心なので <em>is ready</em>。',reading:'<p><strong>関係詞節内：</strong><em>one of the students who are ...</em> では who は students を受けるので are。<em>the only one ... who is ...</em> では one を受けるので is になります。</p><p><strong>集合名詞：</strong>team、family は集団を一つと見るか、構成員を個別に見るかで単複が変わることがあります。</p>',examples:[['The list of required documents is online.','of required documents を外すと The list is online。'],['A number of employees are working remotely.','a number of は「多くの」で、employees に対応して are。']]},
    'infinitives-functions': {meaning:'to不定詞は「to + 動詞原形」という形を持ちますが、文中での役割は一つではありません。<strong>名詞用法</strong>は主語・目的語・補語になり、<strong>形容詞用法</strong>は名詞を後ろから説明し、<strong>副詞用法</strong>は目的・結果・理由などを添えます。<br><br>不定詞を見たら「to の前にある語」だけで判断せず、何を説明しているかをたどります。to の直前に名詞があれば形容詞用法、主節全体の目的を言っていれば副詞用法であることが多いです。',structure:'<p><strong>三用法を役割で分ける：</strong>to do を、名詞・名詞修飾・動作の目的のどれとして読めるかを考えます。</p><ol><li><em>To learn is useful.</em> なら主語で名詞用法。</li><li><em>a book to read</em> なら book を説明する形容詞用法。</li><li><em>studied to pass</em> なら studied の目的を表す副詞用法。</li></ol>',contrast:'<strong>for + 人 + to do：</strong>不定詞の意味上の主語を示します。<strong>of + 人 + to do</strong> は kind、wise など人物の性質を評価する形で使われます。<strong>too ... to do</strong> は「〜すぎて…できない」、enough to do は「…するのに十分」。',mistake:'<strong>× I have a book reading.</strong><br>「読むべき本」なら <em>a book to read</em>。<br><strong>× She went to library for study.</strong><br>目的なら <em>to study</em>、または for studying のように形を整えます。',reading:'<p><strong>疑問詞 + to：</strong><em>what to do</em>、<em>how to use it</em> は名詞句として働きます。疑問詞の後でも動詞は原形で、通常の疑問文語順にはしません。</p><p><strong>原形不定詞：</strong>助動詞、make、let、知覚動詞の一部の後では to を付けない原形不定詞が使われます。</p>',examples:[['She studied hard to pass the exam.','to pass は studied hard の目的を表す副詞用法。'],['I have several emails to answer.','to answer は emails を後ろから説明する形容詞用法。']]},
    'noun-clauses': {meaning:'[[term-clause|名詞節]]は、一つの節が名詞と同じ位置で働く構造です。that節、whether / if節、疑問詞節が、主語・目的語・補語・前置詞の目的語になります。節の中に主語と動詞を含みながら、文全体では「〜ということ」「〜かどうか」という一単位として扱われます。<br><br>疑問詞節は疑問の意味を保ちますが、語順は原則として平叙文です。<em>I know what he wants.</em> であって、<em>what does he want</em> にはなりません。',structure:'<p><strong>節全体を名詞として括る：</strong>動詞・前置詞の後、または文頭に that / whether / 疑問詞が出たら、節の終わりまでを一まとまりにします。</p><ol><li>節が文中で主語・目的語・補語のどこに置かれているかを見る。</li><li>that節では内容を、whether節では二択の不確かさを、疑問詞節では欠けた情報を表す。</li><li>疑問詞節の中が主語 + 動詞の語順か確認する。</li></ol>',contrast:'<strong>that / what：</strong>that は「〜ということ」で節内に欠けた要素がありません。what は「〜すること・もの」で、節内の目的語などを兼ねます。<strong>if / whether：</strong>どちらも「〜かどうか」ですが、前置詞の後・to不定詞の前・or not を伴う形では whether が安全です。',mistake:'<strong>× I do not know what does he want.</strong><br>名詞節内は <em>what he wants</em> の平叙文語順。<br><strong>× The fact what he left surprised me.</strong><br>fact の内容は通常 <em>the fact that he left</em>。',reading:'<p><strong>形式主語 it：</strong><em>It is important that ...</em> では、that節が内容上の主語で、it は形式主語です。長い節を後ろへ送ることで読みやすくしています。</p><p><strong>同格の that：</strong>the idea that ...、the fact that ... の that節は、前の名詞の内容を説明します。関係詞節と違い、that節内に欠けた要素がありません。</p>',examples:[['What she said surprised everyone.','What she said 全体が主語。「彼女が言ったこと」。'],['I am not sure whether the plan will work.','whether節が sure の内容を補う。節内は平叙文語順。']]},
    'adverbial-clauses': {meaning:'[[adverbial-clauses|副詞節]]は、主節の動作・状態に時間、理由、条件、譲歩、目的、結果を加えます。接続詞ごとに論理関係があるため、訳語だけでなく「主節に対してどの情報を足しているか」を捉えます。<br><br>when、before、after、until などの時を表す副詞節では、未来の出来事でも現在形を使うのが重要です。<em>When he arrives, we will start.</em> の arrives は未来の意味でも現在形です。',structure:'<p><strong>副詞節と主節を分ける：</strong>接続詞から節の終わりまでを括り、残りを主節として骨格を取ります。</p><ol><li>接続詞が時間・理由・条件・譲歩・目的のどれを示すか決める。</li><li>副詞節が文頭なら、通常コンマの後から主節が始まる。</li><li>時・条件の副詞節では、未来でも will を置かない原則を確認する。</li></ol>',contrast:'<strong>because / since / as：</strong>いずれも理由を示せますが、because は理由そのものを強く答え、since / as は既知の背景として添えることがあります。<strong>while</strong> は「〜する間」と「〜である一方で」の二義を持ちます。',mistake:'<strong>× When he will arrive, we will start.</strong><br>時を表す副詞節では <em>When he arrives</em>。<br><strong>× Because he was tired, but he continued.</strong><br>because と but は論理関係を二重にしないよう、一方を選びます。',reading:'<p><strong>譲歩：</strong>although / though / even though は「〜だが」。however は副詞で文をつなぐため、文法構造が異なります。</p><p><strong>目的と結果：</strong>so that S can ... は目的、so ... that S cannot ... は程度の結果を表す形です。似た語が何を導くかを確認します。</p>',examples:[['When the meeting ends, I will call you.','未来の意味でも when節は ends と現在形。'],['Although the task was difficult, the team finished it.','although節が譲歩、主節がそれに反する結果を述べる。']]},
    'word-order-and-focus': {meaning:'英語の基本語順は S + V + O + 補語・修飾語ですが、語順は単なる並びではなく、聞き手に何を既知情報・新情報として渡すかを示します。倒置・強調構文・前置は、焦点を当てたい要素を前へ出す操作です。<br><br>長い英文を読むときは、まず [[term-subject|主語]] と [[term-predicate|述語]]の骨格を取り、前置詞句・関係詞節・挿入を後から戻します。語順を変えた表現は例外として暗記するより、何を目立たせているかを考えると理解しやすくなります。',structure:'<p><strong>骨格を先に作る：</strong>文頭の長い句に惑わされず、有限動詞を探して主語との対応を取ります。</p><ol><li>時制を持つ動詞を見つける。</li><li>その動詞の主語・目的語・補語を確定する。</li><li>文頭の副詞句・倒置・強調構文が、どこに焦点を置くかを確認する。</li></ol>',contrast:'<strong>It is A that ...</strong> は A を強調する構文。<strong>What ... is ...</strong> は「…するものは〜だ」と内容を前へ出す擬似分裂文です。<strong>Only then did ...</strong> は限定語句の前置に伴う[[emphasis-and-inversion|倒置]]です。',mistake:'<strong>× Only then I understood.</strong><br>only が文頭の限定副詞句になると、通常 <em>Only then did I understand.</em> と倒置します。<br><strong>× It is important what we act now.</strong><br>形式主語なら <em>It is important that we act now.</em>。',reading:'<p><strong>新情報の位置：</strong>英語は長く新しい情報を文末へ置く傾向があります。受動態や形式主語も、情報を読みやすい位置へ置くために使われます。</p><p><strong>挿入句：</strong>however、in fact、for example などが文中にあっても、主語と動詞の骨格を先に結んでから意味を加えます。</p>',examples:[['Only after the meeting did I understand the problem.','only after the meeting が文頭に出たため did I understand と倒置する。'],['It was the final question that caused the problem.','the final question を焦点化する強調構文。']]},
    'phrasal-verbs-and-collocations': {meaning:'[[term-phrasal-verb|句動詞]]は、動詞に副詞・前置詞が加わって一つの意味を作る表現です。[[term-collocation|コロケーション]]は、特定の語どうしが自然に結び付く習慣的な組み合わせです。どちらも一語ずつの直訳ではなく、まとまりとして記憶・検索することで読解と英作文が安定します。<br><br><em>put off</em> は put と off の単純な足し算ではなく「延期する」、<em>make a decision</em> は「決定を作る」ではなく「決定する」です。前置詞が目的語の前後どちらに置けるかも、表現ごとに異なります。',structure:'<p><strong>まとまりで目的語を取る：</strong>句動詞には、目的語を間に置ける分離型、後ろにしか置けない非分離型があります。</p><ol><li>動詞の後の副詞・前置詞を、切り離さず一単位として調べる。</li><li>名詞目的語を間に置けるか、代名詞ならどこに置くかを確認する。</li><li>make / take / have / give と名詞の自然な組み合わせを、例文ごと覚える。</li></ol>',contrast:'<strong>look up</strong> は「調べる」、<strong>look at</strong> は「見る」。前者は分離でき <em>look the word up</em>、代名詞は <em>look it up</em>。<strong>depend on</strong> は非分離で <em>depend on it</em> とします。',mistake:'<strong>× put off it</strong><br>分離可能な句動詞で目的語が代名詞なら <em>put it off</em>。<br><strong>× do a decision</strong><br>decision と自然に結ぶのは通常 make。コロケーションは日本語から一語ずつ選ばないことが大切です。',reading:'<p><strong>比喩化：</strong>take off、break down、carry out は具体的意味から比喩的意味へ広がります。文脈に合う意味を一語の動詞で言い換えて確認します。</p><p><strong>辞書の見方：</strong>動詞だけでなく、前置詞・副詞まで含めて検索します。例文で目的語の位置と可分性を必ず確認します。</p>',examples:[['We put off the meeting because of the storm.','put off は「延期する」。名詞目的語 the meeting は間に置ける。'],['The result depends on how carefully you check the data.','depend on は前置詞 on を含む非分離型。']]}
  };
  Object.assign(topics, advancedTopics);
  Object.assign(detail, advancedDetail);
  const glossary = {
    'term-determiner': {title:'限定詞', definition:'名詞句の先頭で、名詞の範囲・所有・数量・特定性を示す語。a、the、this、my、some、each などが代表です。', distinction:'冠詞は限定詞の一部です。限定詞全体を理解すると、a / the 以外の名詞の選び方も整理できます。', example:['The three books are mine.','the・three・my が名詞 book の範囲や所有を示す。'], related:['articles-and-determiners','parts-of-speech-nouns']},
    'term-noun-phrase': {title:'名詞句', definition:'中心となる名詞と、それを限定・修飾する語を含むまとまりです。文中で主語・目的語・補語になれます。', distinction:'名詞一語ではなく、a very useful book on grammar の全体が名詞句です。中心語を見つけると骨格が取れます。', example:['The book on the desk is mine.','中心語 book を、the と on the desk が説明する。'], related:['parts-of-speech-nouns','relative-clauses']},
    'term-subject': {title:'主語', definition:'文で「誰が・何が」に当たり、動詞の人称・数を決める中心要素です。命令文では通常省略されます。', distinction:'主語は文頭にあることが多いですが、疑問文・倒置・形式主語では位置だけで決めず動詞との関係を見ます。', example:['What she said surprised me.','What she said という名詞節全体が主語。'], related:['subject-verb-agreement','questions-and-negatives']},
    'term-object': {title:'目的語', definition:'他動詞・前置詞の動作や関係の対象となる名詞句・名詞節です。直接目的語と間接目的語があります。', distinction:'補語は主語・目的語を説明しますが、目的語は動作を受ける対象です。O = C が成り立つかで補語と区別します。', example:['They gave me a gift.','me は間接目的語、a gift は直接目的語。'], related:['verb-patterns-transitive-intransitive','verb-patterns-complement']},
    'term-complement': {title:'補語', definition:'主語または目的語が何であるか・どのような状態かを説明する要素です。SVC・SVOCの C に当たります。', distinction:'目的語のように動作を受けるのではなく、主語・目的語とイコール関係または状態関係を作ります。', example:['They found the room empty.','empty は room の状態を説明する目的格補語。'], related:['verb-patterns-complement','parts-of-speech-adjectives']},
    'term-clause': {title:'節', definition:'主語と動詞を含む語のまとまりです。文として独立できる主節と、ほかの要素として働く従属節があります。', distinction:'句は主語と動詞の組を持たないまとまり、節は主語と動詞の組を持つまとまりです。', example:['because the train was late','the train + was を含むため節。'], related:['noun-clauses','adverbial-clauses','relative-clauses']},
    'term-antecedent': {title:'先行詞', definition:'関係詞が指し示す前の名詞です。関係詞節は先行詞に追加情報を与えます。', distinction:'先行詞を関係詞節の空所へ戻すと、who / which / where の役割が分かります。', example:['The person who called me','person が who の先行詞。'], related:['relative-clauses']},
    'term-predicate': {title:'述語', definition:'主語について何をする・どのようであると述べる部分です。英語では時制を持つ動詞を中心に作られます。', distinction:'日本語の述語より広く、動詞に目的語・補語などが続く述語句全体を指すことがあります。', example:['The team has completed the report.','has completed the report が主語 The team について述べる。'], related:['word-order-and-focus','tenses-present-perfect']},
    'term-tense': {title:'時制', definition:'発話時・基準時に対して、出来事を現在・過去・未来のどこに置くかを示す文法形式です。', distinction:'現在完了の「完了」は時制だけでなく相の働きも含みます。時制と相を分けると理解が精密になります。', example:['She worked yesterday.','worked が過去の時制を示す。'], related:['tenses-past-simple','tenses-present-perfect']},
    'term-aspect': {title:'相（アスペクト）', definition:'動作・状態を、進行中・完了済み・継続中など、時間内部の見え方として捉える文法概念です。', distinction:'時制が「いつ」を置くのに対し、相は「その時点でどう進んでいるか」を示します。', example:['She has been working since morning.','現在完了進行形が継続する過程を表す。'], related:['tenses-progressive','tenses-present-perfect']},
    'term-phrasal-verb': {title:'句動詞', definition:'動詞と副詞・前置詞が結び付いて、一つの語彙的意味を作る表現です。', distinction:'look up と look at のように、後ろの語が変わると意味・目的語の位置が変わります。', example:['Please look up the word.','look up は「調べる」という句動詞。'], related:['phrasal-verbs-and-collocations','prepositions']},
    'term-collocation': {title:'コロケーション', definition:'語と語の自然で慣習的な結び付きです。make a decision、heavy rain、strong evidence などが代表です。', distinction:'文法的に可能でも、母語話者が通常選ばない組み合わせは不自然に聞こえます。', example:['We made a decision quickly.','decision は通常 make と結ぶ。'], related:['phrasal-verbs-and-collocations']}
  };
  Object.entries(glossary).forEach(([id, entry]) => {
    topics[id] = {title:entry.title, category:'用語辞典', lead:entry.definition, pattern:entry.title, point:entry.distinction, example:entry.example, related:entry.related};
    detail[id] = {meaning:entry.definition, structure:`<p><strong>見分け方：</strong>${entry.distinction}</p>`, contrast:`関連する文法項目を参照し、文中でこの用語がどの要素を指すか確認します。`, mistake:`<strong>用語は訳語だけで覚えない：</strong>例文の中で、どの語句がその役割を担うかを確認します。`, reading:`<p><strong>学習の使い方：</strong>本文でこの用語を見つけたら、ここへ戻って定義・例・関連項目を往復してください。</p>`, examples:[entry.example]};
  });
  const translations = {
    "A researcher proposed a new method.":"ある研究者が新しい方法を提案した。",
    "The method reduced the cost of production.":"その方法は生産コストを削減した。",
    "The manager kept the meeting short.":"管理者は会議を短く済ませた。",
    "The lecture was interesting, but the students were tired.":"講義は面白かったが、学生たちは疲れていた。",
    "She almost finished the report.":"彼女は報告書をほぼ仕上げた。",
    "Fortunately, the train arrived on time.":"幸い、電車は時間どおりに到着した。",
    "She stopped talking when the meeting began.":"会議が始まると、彼女は話すのをやめた。",
    "She stopped to talk to a customer.":"彼女は顧客と話すために立ち止まった。",
    "We discussed the proposal in detail.":"私たちはその提案について詳しく議論した。",
    "The train arrived at the station on time.":"電車は時間どおりに駅に到着した。",
    "The committee elected her president.":"委員会は彼女を会長に選んだ。",
    "The sky became dark before the storm.":"嵐の前に空が暗くなった。",
    "Water boils at 100 degrees Celsius.":"水は摂氏100度で沸騰する。",
    "The conference starts at nine tomorrow.":"明日の会議は9時に始まる。",
    "Prices are rising quickly this year.":"今年は物価が急速に上昇している。",
    "I was cooking when the phone rang.":"電話が鳴ったとき、私は料理をしていた。",
    "You must wear a helmet in this area.":"この区域ではヘルメットを着用しなければならない。",
    "She may have missed the train.":"彼女は電車に乗り遅れたのかもしれない。",
    "The growing market attracts investors.":"成長している市場は投資家を引きつける。",
    "The documents submitted yesterday are being reviewed.":"昨日提出された書類は現在審査中だ。",
    "Walking to work, I saw John.":"歩いて出勤する途中、ジョンを見かけた。",
    "Based on the report, we changed the plan.":"報告書に基づいて、私たちは計画を変更した。",
    "Although it was late, we continued the discussion.":"遅い時間だったが、私たちは議論を続けた。",
    "We stayed inside because it was raining.":"雨が降っていたので、私たちは屋内にいた。",
    "This method is more efficient than the old one.":"この方法は以前の方法より効率がよい。",
    "The more carefully you read, the fewer mistakes you make.":"注意深く読めば読むほど、間違いは少なくなる。",
    "Why did the client cancel the order?":"なぜ顧客は注文を取り消したのですか。",
    "Who sent this email?":"誰がこのメールを送ったのですか。",
    "She said that she was busy.":"彼女は忙しいと言った。",
    "He asked whether I was ready.":"彼は私の準備ができているか尋ねた。",
    "They suggested that he take a break.":"彼らは彼に休憩を取るよう提案した。",
    "It is essential that every member be informed.":"全員に知らせることが不可欠だ。",
    "Never have I seen such a view.":"私はこのような景色を見たことがない。",
    "It was Ken that called me.":"私に電話したのはケンだった。",
    "I need some information about the course.":"その講座についての情報がいくらか必要です。",
    "A student asked a question, and the teacher answered it.":"ある学生が質問し、その先生がそれに答えた。",
    "Only a few students understood the rule.":"その規則を理解した生徒はほんの少数だった。",
    "There is little time left.":"残り時間はほとんどない。",
    "The list of required documents is online.":"必要書類の一覧はオンラインにある。",
    "A number of employees are working remotely.":"多くの従業員がリモートで働いている。",
    "She studied hard to pass the exam.":"彼女は試験に合格するために一生懸命勉強した。",
    "I have several emails to answer.":"私は返信すべきメールをいくつか抱えている。",
    "What she said surprised everyone.":"彼女が言ったことは皆を驚かせた。",
    "I am not sure whether the plan will work.":"その計画がうまくいくか確信がない。",
    "When the meeting ends, I will call you.":"会議が終わったら、あなたに電話します。",
    "Although the task was difficult, the team finished it.":"その課題は難しかったが、チームはそれを終えた。",
    "Only after the meeting did I understand the problem.":"会議の後になって初めて、私はその問題を理解した。",
    "It was the final question that caused the problem.":"問題を引き起こしたのは最後の質問だった。",
    "We put off the meeting because of the storm.":"嵐のため、私たちは会議を延期した。",
    "The result depends on how carefully you check the data.":"結果はあなたがどれだけ注意深くデータを確認するかにかかっている。",
    "The three books are mine.":"その3冊の本は私のものです。",
    "The book on the desk is mine.":"机の上にある本は私のものです。",
    "What she said surprised me.":"彼女が言ったことは私を驚かせた。",
    "They gave me a gift.":"彼らは私に贈り物をくれた。",
    "They found the room empty.":"彼らは部屋が空だと分かった。",
    "because the train was late":"電車が遅れたので",
    "The person who called me":"私に電話した人",
    "The team has completed the report.":"チームは報告書を完成させた。",
    "She worked yesterday.":"彼女は昨日働いた。",
    "She has been working since morning.":"彼女は朝からずっと働いている。",
    "Please look up the word.":"その単語を調べてください。",
    "We made a decision quickly.":"私たちはすぐに決断した。",
    'We signed the contract on Monday.':'私たちは月曜日に契約書へ署名した。',
    'Did you see the email I sent?':'私が送ったメールを見ましたか。',
    'I have already sent the invoice.':'私はすでに請求書を送った。',
    'Have you ever visited Kyoto?':'これまでに京都を訪れたことがありますか。',
    'She had left before I called.':'私が電話する前に、彼女は出発していた。',
    'By the time the guests arrived, we had prepared everything.':'客が到着するまでに、私たちはすべてを準備していた。',
    'She avoided talking about the problem.':'彼女はその問題について話すのを避けた。',
    'We plan to launch the service in May.':'私たちは5月にそのサービスを開始する予定だ。',
    'The application will be reviewed within five days.':'申請書は5日以内に審査される。',
    'All seats have been reserved.':'すべての座席は予約済みだ。',
    'The person who called you is my manager.':'あなたに電話した人は私の上司です。',
    'This is the office where we held the meeting.':'ここが私たちが会議を開いたオフィスです。',
    'If I were you, I would accept the offer.':'もし私があなたなら、その申し出を受けるだろう。',
    'If she had studied, she would have passed.':'もし彼女が勉強していたなら、合格していただろう。',
    'He is responsible for managing the budget.':'彼は予算管理を担当している。',
    'The meeting starts at nine on Monday.':'会議は月曜日の9時に始まる。'
  };
  const quizzes = [
    ['parts-of-speech-nouns','私は新しいノートパソコンが必要です。','I|need|a|new|laptop'],['parts-of-speech-nouns','書類は机の上にあります。','The|documents|are|on|the|desk'],
    ['parts-of-speech-adjectives','これは重要な決断です。','This|is|an|important|decision'],['parts-of-speech-adjectives','部屋は静かです。','The|room|is|quiet'],
    ['parts-of-speech-adverbs','彼女は英語を流ちょうに話す。','She|speaks|English|fluently'],['parts-of-speech-adverbs','電車は遅れて到着した。','The|train|arrived|late'],
    ['verb-patterns-gerund-infinitive','彼らは会議を延期することに決めた。','They|decided|to|postpone|the|meeting'],['verb-patterns-gerund-infinitive','彼は本を読むのを楽しむ。','He|enjoys|reading|books'],
    ['verb-patterns-transitive-intransitive','私たちはその問題について議論した。','We|discussed|the|problem'],['verb-patterns-transitive-intransitive','彼女は助言に耳を傾けた。','She|listened|to|the|advice'],
    ['verb-patterns-complement','その知らせは彼を幸せにした。','The|news|made|him|happy'],['verb-patterns-complement','彼らは彼女を社長に選んだ。','They|elected|her|president'],
    ['tenses-present-simple','店は9時に開く。','The|store|opens|at|nine'],['tenses-present-simple','彼は自宅で働いている。','He|works|from|home'],
    ['tenses-present-perfect','私はすでに請求書を送った。','I|have|already|sent|the|invoice'],['tenses-present-perfect','彼女は何年もここに住んでいる。','She|has|lived|here|for|years'],
    ['tenses-past-simple','私たちは月曜日に契約書へ署名した。','We|signed|the|contract|on|Monday'],['tenses-past-simple','彼らは先週末に私たちを訪ねた。','They|visited|us|last|weekend'],
    ['tenses-past-perfect','私が電話する前に、彼女は出発していた。','She|had|left|before|I|called'],['tenses-past-perfect','私たちが到着するまでに、会議は始まっていた。','The|meeting|had|started|before|we|arrived'],
    ['tenses-progressive','私は試験に向けて勉強している。','I|am|studying|for|the|test'],['tenses-progressive','価格は急速に上昇している。','Prices|are|rising|quickly'],
    ['modals','あなたはヘルメットを着用しなければならない。','You|must|wear|a|helmet'],['modals','私たちは今出発したほうがよい。','We|should|leave|now'],
    ['passive-voice','申請書は5日以内に審査される。','The|application|will|be|reviewed|within|five|days'],['passive-voice','荷物は今朝配達された。','The|package|was|delivered|this|morning'],
    ['relative-clauses','あなたに電話した人は私の上司です。','The|person|who|called|you|is|my|manager'],['relative-clauses','私が買った本は高価だった。','The|book|that|I|bought|was|expensive'],
    ['conditionals','もし私があなたなら、その申し出を受けるだろう。','If|I|were|you|I|would|accept|the|offer'],['conditionals','もし雨が降ったら、私たちは中にいる。','If|it|rains|we|will|stay|inside'],
    ['participles','成長している市場は投資家を引きつける。','The|growing|market|attracts|investors'],['participles','割れた窓は修理が必要だ。','The|broken|window|needs|repair'],
    ['participial-clauses','歩いて出勤中に、私はジョンを見かけた。','Walking|to|work|I|saw|John'],['participial-clauses','報告書に基づき、私たちは計画を変更した。','Based|on|the|report|we|changed|the|plan'],
    ['conjunctions','雨が降っていたので、私たちは家にいた。','Because|it|was|raining|we|stayed|home'],['conjunctions','彼女は疲れていたが、続けた。','Although|she|was|tired|she|continued'],
    ['prepositions','彼は予算管理を担当している。','He|is|responsible|for|managing|the|budget'],['prepositions','鍵は机の上にある。','The|keys|are|on|the|table'],
    ['comparisons','この車はあの車より速い。','This|car|is|faster|than|that|one'],['comparisons','私のかばんはあなたのものと同じくらい重い。','My|bag|is|as|heavy|as|yours'],
    ['questions-and-negatives','あなたは顧客に電話しましたか。','Did|you|call|the|client'],['questions-and-negatives','なぜあなたは遅いのですか。','Why|are|you|late'],
    ['reported-speech','彼女は忙しいと言った。','She|said|that|she|was|busy'],['reported-speech','彼は私の準備ができているか尋ねた。','He|asked|whether|I|was|ready'],
    ['subjunctive','彼らは彼が休憩を取るよう勧めた。','They|suggested|that|he|take|a|break'],['subjunctive','彼女が出席することが不可欠だ。','It|is|essential|that|she|be|present'],
    ['emphasis-and-inversion','私はこれを一度も見たことがない。','Never|have|I|seen|this|before'],['emphasis-and-inversion','私に電話したのはケンだった。','It|was|Ken|that|called|me']
  ].map(([topic, translation, words]) => ({ topic, translation, answer: words.split('|') }));
  quizzes.push(
    ...[['articles-and-determiners','ある学生が質問し、その先生が答えた。','A|student|asked|a|question|and|the|teacher|answered|it'],['articles-and-determiners','私はその講座についての情報がいくらか必要です。','I|need|some|information|about|the|course'],
      ['quantifiers','その規則を理解した生徒はほんの少数だった。','Only|a|few|students|understood|the|rule'],['quantifiers','残り時間はほとんどない。','There|is|little|time|left'],
      ['subject-verb-agreement','必要書類の一覧はオンラインにある。','The|list|of|required|documents|is|online'],['subject-verb-agreement','多くの従業員がリモートで働いている。','A|number|of|employees|are|working|remotely'],
      ['infinitives-functions','彼女は試験に合格するために一生懸命勉強した。','She|studied|hard|to|pass|the|exam'],['infinitives-functions','私は返事をするメールをいくつか持っている。','I|have|several|emails|to|answer'],
      ['noun-clauses','彼女が言ったことは皆を驚かせた。','What|she|said|surprised|everyone'],['noun-clauses','私はその計画がうまくいくか確信がない。','I|am|not|sure|whether|the|plan|will|work'],
      ['adverbial-clauses','会議が終わったら、あなたに電話します。','When|the|meeting|ends|I|will|call|you'],['adverbial-clauses','難しかったが、チームはそれを終えた。','Although|the|task|was|difficult|the|team|finished|it'],
      ['word-order-and-focus','会議の後になって初めて、その問題を理解した。','Only|after|the|meeting|did|I|understand|the|problem'],['word-order-and-focus','問題を引き起こしたのは最後の質問だった。','It|was|the|final|question|that|caused|the|problem'],
      ['phrasal-verbs-and-collocations','嵐のため、私たちは会議を延期した。','We|put|off|the|meeting|because|of|the|storm'],['phrasal-verbs-and-collocations','結果はあなたがどれだけ注意深くデータを確認するかにかかっている。','The|result|depends|on|how|carefully|you|check|the|data']]
      .map(([topic, translation, words]) => ({ topic, translation, answer: words.split('|') }))
  );

  const keys = Object.keys(topics);
  const link = id => `<a class="wiki-link" href="/grammar/${id}.html">${topics[id]?.title || id}</a>`;
  const escapeHtml = text => text.replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const termLinks = {'限定詞':'term-determiner','名詞句':'term-noun-phrase','主語':'term-subject','目的語':'term-object','補語':'term-complement','節':'term-clause','先行詞':'term-antecedent','述語':'term-predicate','時制':'term-tense','相（アスペクト）':'term-aspect','句動詞':'term-phrasal-verb','コロケーション':'term-collocation'};
  const linkExplicit = text => { const protectedLinks = []; const safe = text.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, id, label) => { const marker = `@@WIKI_LINK_${protectedLinks.length}@@`; protectedLinks.push(`<a class="wiki-link" href="/grammar/${id}.html">${label}</a>`); return marker; }); return {safe, protectedLinks}; };
  const restoreLinks = ({safe, protectedLinks}) => protectedLinks.reduce((result, html, index) => result.replaceAll(`@@WIKI_LINK_${index}@@`, html), safe);
  const linkTerms = text => Object.entries(termLinks).sort(([a],[b]) => b.length - a.length).reduce((result, [label, id]) => result.replaceAll(label, `<a class="wiki-link" href="/grammar/${id}.html">${label}</a>`), text);
  function wikiText(text) {
    const explicit = linkExplicit(escapeHtml(text));
    let safe = explicit.safe;
    const names = keys.filter(id => topics[id].category !== '用語辞典')
      .map(id => [topics[id].title, id]);
    // Reserve longer matches before linking shorter terms within them.
    const labels = [...Object.entries(termLinks), ...names];
    for (const [label, id] of labels.sort(([a], [b]) => b.length - a.length)) {
      if (!safe.includes(label)) continue;
      const marker = `@@WIKI_LINK_${explicit.protectedLinks.length}@@`;
      explicit.protectedLinks.push(`<a class="wiki-link" href="/grammar/${id}.html">${label}</a>`);
      safe = safe.replaceAll(label, marker);
    }
    return restoreLinks({safe, protectedLinks:explicit.protectedLinks});
  }
  function wikiHTML(text) { const explicit = linkExplicit(text); return restoreLinks({safe:linkTerms(explicit.safe), protectedLinks:explicit.protectedLinks}); }
  function topicList(selected, filter='') { const q = filter.trim().toLowerCase(); const searchable = id => [topics[id].title, topics[id].category, topics[id].lead, topics[id].point, JSON.stringify(detail[id] || {})].join(' ').toLowerCase(); return keys.filter(id => searchable(id).includes(q)).map(id => `<li><a class="${selected===id?'active':''}" href="/grammar/${id}.html">${topics[id].title}<small>　${topics[id].category}</small></a></li>`).join('') || '<li class="empty">本文・用語を含めて見つかりませんでした</li>'; }
  let quizState = null;
  function pickQuiz(topic, previousAnswer = '') { const candidates = quizzes.filter(q => q.topic === topic && q.answer.join(' ') !== previousAnswer); const source = candidates.length ? candidates : quizzes.filter(q => q.topic === topic); return source.length ? source[Math.floor(Math.random() * source.length)] : quizzes[Math.floor(Math.random() * quizzes.length)]; }
  function shuffle(items) { const copy = [...items]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; }
  function quizMarkup() { return `<section class="scramble-card" aria-label="並び替え文法問題"><div class="quiz-meta">暗記無双をお試し</div><h2>単語を正しい順にタップ</h2><p>日本語訳を見て、下の単語を英文の語順どおりに選んでください。間違えた単語は確定せず、もう一度選べます。</p><p class="quiz-translation" id="quiz-translation"></p><div class="quiz-slots" id="quiz-slots"></div><p id="quiz-feedback" class="quiz-feedback" aria-live="polite"></p><div class="quiz-pool" id="quiz-pool"></div><div class="quiz-actions"><button class="quiz-action" data-quiz-action="undo">1語戻す</button><button class="quiz-action primary" data-quiz-action="restart">この問題をやり直す</button><button class="quiz-action primary" data-quiz-action="next">次の問題</button></div></section>`; }
  function renderQuiz() { const slots = document.getElementById('quiz-slots'), pool = document.getElementById('quiz-pool'), feedback = document.getElementById('quiz-feedback'), translation = document.getElementById('quiz-translation'); if (!slots || !quizState) return; const {answer, selected, poolWords, translation:jp, message, status} = quizState; translation.textContent = jp; slots.innerHTML = answer.map((_, i) => `<span class="quiz-slot ${i < selected.length ? 'filled' : ''}">${i < selected.length ? escapeHtml(selected[i]) : '　'}</span>`).join(''); pool.innerHTML = poolWords.map((word, i) => `<button class="quiz-token" data-quiz-token="${i}">${escapeHtml(word)}</button>`).join(''); feedback.textContent = message || `語順通りにタップ（残り${poolWords.length}語）`; feedback.className = `quiz-feedback ${status || ''}`; }
  function resetQuiz(topic, previousAnswer = '') { const q = pickQuiz(topic, previousAnswer); quizState = {...q, selected:[], poolWords:shuffle(q.answer), message:'', status:''}; renderQuiz(); }
  function restartCurrentQuiz() { quizState = {...quizState, selected:[], poolWords:shuffle(quizState.answer), message:'', status:''}; renderQuiz(); }
  function chooseToken(index) { if (!quizState || quizState.status === 'success') return; const word = quizState.poolWords[index], expected = quizState.answer[quizState.selected.length]; if (word !== expected) { quizState.message = `「${word}」は次の語ではありません。日本語訳と空欄の位置を見直してください。`; quizState.status = 'error'; renderQuiz(); return; } quizState.selected.push(word); quizState.poolWords.splice(index, 1); if (quizState.selected.length === quizState.answer.length) { quizState.message = '正解です！英文を完成できました。'; quizState.status = 'success'; } else { quizState.message = '正解です。次の語を選びましょう。'; quizState.status = ''; } renderQuiz(); }
  function articleHtml(id){ const t=topics[id], d=detail[id], backlinks=keys.filter(key=>topics[key].related.includes(id)), canPractice=quizzes.some(quiz=>quiz.topic===id); const examples=d?.examples || [t.example]; return `<div class="breadcrumb"><a href="/anki-musou.html">暗記無双</a> / <a href="/english-grammar.html">英文法Wiki</a> / ${t.category}</div><h1>${t.title}</h1><p class="lead">${wikiText(t.lead)}</p><div class="note"><strong>まずここを押さえる</strong><br>${wikiText(t.point)}</div><h2>形</h2><div class="formula">${escapeHtml(t.pattern)}</div>${d?`<h2>意味と使い分け</h2><p>${wikiHTML(d.meaning)}</p>${d.structure ? `<h2>構文を読む手順</h2><section class="textbook-note">${wikiHTML(d.structure)}</section>` : ''}<div class="article-grid"><section><h3>似た形との違い</h3><p>${wikiHTML(d.contrast)}</p></section><section><h3>よくある誤り</h3><div class="mistake">${wikiHTML(d.mistake)}</div></section></div>${d.reading ? `<h2>読解・英作文での判断</h2><section class="textbook-note">${wikiHTML(d.reading)}</section>` : ''}`:''}<h2>例文で確認する</h2>${examples.map(x=>`<div class="example"><strong>${escapeHtml(x[0])}</strong>${(x[2] || translations[x[0]] || (!d ? x[1] : '')) ? `<span>訳：${escapeHtml(x[2] || translations[x[0]] || x[1])}</span>` : ''}${d ? `<small>確認：${wikiText(x[1])}</small>` : ''}</div>`).join('')}<h2>関連する文法</h2><div class="related">${t.related.map(link).join('')}</div>${backlinks.length?`<h2>この項目を参照しているページ</h2><div class="related">${backlinks.map(link).join('')}</div>`:''}${canPractice ? quizMarkup() : `<section class="textbook-note"><p><strong>用語を定着させる：</strong>この用語が使われている関連項目へ進み、例文の中で役割を確認してください。</p></section>`}<h2>暗記無双で練習する</h2><p>Bookモードの詳細解説では、この項目が使われている文にリンクが表示されます。例文を単語帳に保存し、語順並び替えと復習に使ってください。</p><a class="wiki-link" href="/anki-musou.html">暗記無双の使い方を見る →</a>`;  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {topics, topicList, articleHtml, escapeHtml};
  } else {
    const legacy = new URLSearchParams(location.search).get('topic');
    const id = document.querySelector('.grammar-shell').dataset.topic;
    if (legacy && Object.hasOwn(topics, legacy)) {
      location.replace('/grammar/' + legacy + '.html' + location.hash);
    }
    const list = document.getElementById('topic-list');
    const article = document.getElementById('article');
    document.getElementById('search').addEventListener('input', event => {
      list.innerHTML = topicList(id, event.target.value);
    });
    if (document.getElementById('quiz-pool')) resetQuiz(id);
    article.addEventListener('click', event => { const token = event.target.closest('[data-quiz-token]'); const action = event.target.closest('[data-quiz-action]'); if (token) chooseToken(Number(token.dataset.quizToken)); if (action && quizState) { if (action.dataset.quizAction === 'undo' && quizState.selected.length) { quizState.poolWords.push(quizState.selected.pop()); quizState.message = ''; quizState.status = ''; renderQuiz(); } if (action.dataset.quizAction === 'restart') restartCurrentQuiz(); if (action.dataset.quizAction === 'next') resetQuiz(id, quizState.answer.join(' ')); } });
  }
