var canvas, canvasContext, centeredCanvas = document.getElementsByClassName('center_item')[0];

var fullScreenButton = $('fullScreenButton'); // not really a button; more like an anchor tag
var fullScreen = false;

var body = document.body;

var finalBottomNumber = 200;

var windowHeight = window.innerHeight;

var seaWidth, seaHeight, seaYPosition;

var exitKey = false;
var a = false;
var b = false;
var c = false;
var d = false;

var up = false;
var down = false;
var left = false;
var right = false;

var fingerTouch = false;

var start = false;
var paused = false;

var lives = 3; // starts off as three lives
var lowerLives = false;

var runOnce = false;

var upArrowX = 50;var upArrowY = 150;
var downArrowX = 50, downArrowY = 450; // work here later

var pauseResumeX = 680, pauseResumeY = 500;

var screenWidth, screenHeight;

var wigImage = document.createElement('img');
var wigImageLoaded = false;

var orangeFishImages  = [document.createElement('img'),document.createElement('img')],
    purpleFishImages  = [document.createElement('img'),document.createElement('img')],
    greenFishImages   = [document.createElement('img'),document.createElement('img')],
    redFishImages     = [document.createElement('img'),document.createElement('img')],
    yellowFishImages  = [document.createElement('img'),document.createElement('img')],
    purpleFish2Images = [document.createElement('img'),document.createElement('img')],
    greenFish2Images  = [document.createElement('img'),document.createElement('img')],
    redFish2Images    = [document.createElement('img'),document.createElement('img')];

var orangeFishLoaded1 = false,
    orangeFishLoaded2 = false,
    purpleFishLoaded1 = false,
    purpleFishLoaded2 = false,
    greenFishLoaded1  = false,
    greenFishLoaded2  = false,
    redFishLoaded1    = false,
    redFishLoaded2    = false,
    yellowFishLoaded1 = false,
    yellowFishLoaded2 = false,
    purpleFish2Loaded1= false,
    purpleFish2Loaded2= false,
    greenFish2Loaded1 = false,
    greenFish2Loaded2 = false,
    redFish2Loaded1   = false,
    redFish2Loaded2   = false;

var allFishLoaded = false;

var demoFish1Position = 600,
    demoFish2Position = 540,
    demoFish3Position = 480,
    demoFish4Position = 420;

var demoMosesPosition,
    demoIsraelite1Position,
    demoIsraelite2Position,
    demoIsraelite3Position;

    var demoIsraelite2Images = [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')];
    var demoIsraelite2FrameId = 0;
    var demoIsraelite2Image1Loaded = demoIsraelite2Image2Loaded = demoIsraelite2Image3Loaded = demoIsraelite2Image4Loaded = false;

    var demoIsraelite3Images = [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')];
    var demoIsraelite3FrameId = 0;
    var demoIsraelite3Image1Loaded = demoIsraelite3Image2Loaded = demoIsraelite3Image3Loaded = demoIsraelite3Image4Loaded = false;

// Promotional Images for visiting website and donations page
var qrCodeImage = document.createElement('img');
var financeQrCodeImage = document.createElement('img');

// retro logo
var retroLogoImage = document.createElement('img');

// promotional images and retro logo image load flags
var qrCodeImageLoaded = false,
	financeQrCodeImageLoaded = false;
	
var retroLogoImageLoaded = false;

var demoCrab1Position = 20,
    demoCrab2Position = 80,
    demoCrab3Position = 140,
    demoCrab4Position = 200;

var crabWalkPositions = [document.createElement('img'), document.createElement('img'), document.createElement('img')];
var crabImage1Loaded = false,
    crabImage2Loaded = false,
    crabImage3Loaded = false;

var currentCrabImage;

var chameleon = ['red', 'lightblue', 'green', 'yellow'];
var chameleonID = 0;

var crabs = [];
var crabOutput = 1;
var crabOutputIncrement = false;

const CRAB_POSITIONS = [220,240, 260,  280,  300, 320,  340,  360];

var shells = [];
var shellMax = 3;
var shellOutput = 1; // may or may not be used
var shellOutputIncrement = false; // may or may not be used
var shellOutputTimer = 0; // first starts off as 0; counts by 0.5
var shellOutputTimeLimit = 2;

var shellColors = [document.createElement('img'), document.createElement('img')];

var pinkShellLoaded = false,
    blueShellLoaded = false;

var bonusShellFrames = [document.createElement('img'), document.createElement('img')];
var bonusShellFrameId = 0;
var bonusShellX = 800; // always hidden until needed
var bonusShellY = randomPositionBonusShell(); // randomize it from the start!
var bonusShellNeeded = false;
var bonusShellCountdown = 5;
var bonusShellCaught = false;
var preventBonusShellCrabPush = false;

var bonusShellFrame1Loaded = false,
    bonusShellFrame2Loaded = false;

var fishPositionId = 0;
var fishPositions = [400, 500, 600, 400, 500, 600, 500, 400];
var fishDirectionTimer = 0;
var flipTimeChoices;

var fish1, fish2, fish3, fish4, fish5, fish6, fish7, fish8;

var noMoreQuestions = false; 

var win = false;

var currentPosition;
var lastPosition;

var A_choice, B_choice, C_choice, D_choice; // will be used to distribute the multiple choice answers

var mosesX = -35;
var mosesY = 290;
var mosesIncrement = Math.floor(Math.random()) >= 1 ? true : false; // lets the computer choose which direction moses should go
var mosesCaught = false;
var mosesImages = [document.createElement('img'),document.createElement('img'),document.createElement('img'),document.createElement('img')];
var mosesDeadImages = [document.createElement('img'),document.createElement('img'),document.createElement('img'),document.createElement('img')];
var mosesImage1Loaded = false,
    mosesImage2Loaded = false,
    mosesImage3Loaded = false,
    mosesImage4Loaded = false;

var mosesImagesLoaded = false;

var mosesImageDead1Loaded = false,
    mosesImageDead2Loaded = false,
    mosesImageDead3Loaded = false,
    mosesImageDead4Loaded = false;
var mosesImageId = 0; // start on the first stance, bro!

var mosesEyeBlinkImage = document.createElement('img');
var mosesEyeBlinkImageLoaded = false;

var mosesBlinkNow = false;
var mosesBlinkCounter = 0;

var gameOver = false;
var crossedOver = false;

var started = false;

var score = 0;
var highScore = 0;
var lastHighScore;

var countdownNumber = 0;

var testX = 0;
var testY = 0;

var confirmed = false;

var timer = 0;
var timerEnd = 16;
var timerSetToZeroOnce = false;
var timerReset = false;

var level = 1; // set back to 1 when done testing
var newLevelStarted = false;

var allQuestions = [ // main array
    [ // array for Mark
        null,
        [ // Mark - level 1
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, who wrote the[BREAK]book?",
                potential_answers: "simon peter,john mark,luke the physician,matthew levi",
                actual_answer: "john mark"
            },
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, which were[BREAK]main sects of Judaism in Jesus'[BREAK]day?",
                potential_answers: "a. the sadducees,b. the pharisees,c. the essenes,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, Mark's[BREAK]Christology is a paradoxical[BREAK]mixture of what two things?",
                potential_answers: "justice and mercy,wisdom and folly,power and weakness,joy and sorrow",
                actual_answer: "power and weakness"
            },
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, what does the[BREAK]Greek title for this book simply[BREAK]mean?",
                potential_answers: "the good news,according to mark,the life of jesus,gospel of peter",
                actual_answer: "according to mark"
            },
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, when was the[BREAK]book written?",
                potential_answers: "in the second century a.d.,in the mid first century a.d.,in the fourth century a.d.,in the first century b.c.",
                actual_answer: "in the mid first century a.d."
            },
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, at the time[BREAK]of Jesus, Judea was part of what?",
                potential_answers: "the greek empire,the roman empire,the persian empire,the babylonian empire",
                actual_answer: "the roman empire"
            },
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, who are at[BREAK]the center of the teaching on[BREAK]discipleship?",
                potential_answers: "the seventy,the pharisees,the twelve apostles,the women at the tomb",
                actual_answer: "the twelve apostles"
            },
            // SDABC on Mark
            {
                question_type: "multiple",
                book_id: 0,
                question: "In the SDABC on Mark, in[BREAK]confronting whom did Jesus[BREAK]particularly face evil powers?",
                potential_answers: "roman soldiers,demon-possessed persons,tax collectors,the pharisees",
                actual_answer: "demon-possessed persons"
            },
            // Mark 1:2
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:2, “Behold, I send My ___[BREAK]before Your ___, Who will ___ Your[BREAK]way...”",
                potential_answers: "messenger; face; prepare,leprosy; face; prepare,messenger; honey; prepare,messenger; face; daylight",
                actual_answer: "messenger; face; prepare"
            },
            // Mark 1:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:5, in what river were the[BREAK]people baptized by John?",
                potential_answers: "the nile river,the euphrates river,the river chebar,the jordan river",
                actual_answer: "the jordan river"
            }
        ], // end of Mark - level 1
        [ // Mark - level 2
            // Mark 1:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:6, what did John the[BREAK]Baptist eat?",
                potential_answers: "a. locusts,b. wild honey,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // Mark 1:8
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:8, “I indeed baptized you[BREAK]with ___, but He will baptize you[BREAK]with the ___ ___.”",
                potential_answers: "taught; holy; spirit,water; holy; spirit,water; andrew; spirit,water; holy; christ",
                actual_answer: "water; holy; spirit"
            },
            // Mark 1:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:10, what did Jesus see[BREAK]descending upon Him like a dove?",
                potential_answers: "the spirit,an angel,a cloud,a flame of fire",
                actual_answer: "the spirit"
            },
            // Mark 1:12
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:12, “Immediately the ___[BREAK]drove Him into the ___.”",
                potential_answers: "andrew; wilderness,spirit; synagogues,spirit; wilderness,judea; fishers",
                actual_answer: "spirit; wilderness"
            },
            // Mark 1:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:13, how long was Jesus in[BREAK]the wilderness, tempted by Satan?",
                potential_answers: "seven days,forty days,three days,forty years",
                actual_answer: "forty days"
            },
            // Mark 1:14
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:14, “Jesus came to ___,[BREAK]preaching the ___ of the kingdom of[BREAK]___.”",
                potential_answers: "galilee; gospel; god,abiathar; gospel; god,galilee; dove; god,galilee; gospel; you",
                actual_answer: "galilee; gospel; god"
            },
            // Mark 1:17
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:17, “___ Me, and I will[BREAK]make you become ___ of ___.”",
                potential_answers: "come; shepherds; sheep,follow; servants; all,follow; fishers; men,believe; keepers; men",
                actual_answer: "follow; fishers; men"
            },
            // Mark 1:17
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:17, what did Jesus say He[BREAK]would make Simon and Andrew become?",
                potential_answers: "fishers of men,servants of all,shepherds of the flock,builders of the temple",
                actual_answer: "fishers of men"
            },
            // Mark 1:18
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:18, “They immediately[BREAK]left their ___ and ___ Him.”",
                potential_answers: "nets; followed,demons; followed,nets; pleased,sins; searched",
                actual_answer: "nets; followed"
            },
            // Mark 1:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:23, “There was a ___ in[BREAK]their ___ with an ___ spirit.”",
                potential_answers: "man; synagogue; unclean,out; synagogue; unclean,man; believe; unclean,man; synagogue; daylight",
                actual_answer: "man; synagogue; unclean"
            }
        ], // end of Mark - level 2
        [ // Mark - level 3
            // Mark 1:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:24, what title did the[BREAK]unclean spirit give Jesus?",
                potential_answers: "the king of the jews,the son of david,the holy one of god,the son of the most high god",
                actual_answer: "the holy one of god"
            },
            // Mark 1:27
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:27, “For with ___ He[BREAK]commands even the ___ spirits, and[BREAK]they ___ Him.”",
                potential_answers: "purpose; unclean; obey,authority; solitary; obey,authority; unclean; obey,authority; unclean; hair",
                actual_answer: "authority; unclean; obey"
            },
            // Mark 1:28
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:28, “Immediately His ___[BREAK]spread throughout all the ___[BREAK]around ___.”",
                potential_answers: "knew; region; galilee,fame; once; galilee,fame; region; jerusalem,fame; region; galilee",
                actual_answer: "fame; region; galilee"
            },
            // Mark 1:30
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:30, whose wife's mother[BREAK]lay sick with a fever?",
                potential_answers: "andrew's,levi's,simon's,zebedee's",
                actual_answer: "simon's"
            },
            // Mark 1:33
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:33, “And the whole ___[BREAK]was gathered ___ at the ___.”",
                potential_answers: "city; together; door,well; together; door,city; prepare; door,city; together; honey",
                actual_answer: "city; together; door"
            },
            // Mark 1:36
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:36, “And ___ and those[BREAK]who were with Him ___ for ___.”",
                potential_answers: "satan; searched; him,simon; astonished; him,simon; searched; god,simon; searched; him",
                actual_answer: "simon; searched; him"
            },
            // Mark 1:37
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:37, “Everyone is ___ for[BREAK]___.”",
                potential_answers: "evening; you,looking; god,looking; you,baptizing; one",
                actual_answer: "looking; you"
            },
            // Mark 1:39
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:39, “He was preaching in[BREAK]their ___ throughout all ___, and[BREAK]casting out ___.”",
                potential_answers: "heavens; galilee; demons,synagogues; galilee; demons,synagogues; jerusalem; demons,synagogues; galilee; nets",
                actual_answer: "synagogues; galilee; demons"
            },
            // Mark 1:40
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:40, “If You are ___, You[BREAK]can make me ___.”",
                potential_answers: "able; whole,willing; well,willing; clean,ready; healed",
                actual_answer: "willing; clean"
            },
            // Mark 1:41
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:41, what did Jesus say to[BREAK]the leper?",
                potential_answers: "your sins are forgiven you,your faith has made you well,stretch out your hand,i am willing; be cleansed",
                actual_answer: "i am willing; be cleansed"
            }
        ], // end of Mark - level 3
        [ // Mark - level 4
            // Mark 1:42
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:42, “As soon as He had[BREAK]___, immediately the ___ left him,[BREAK]and he was ___.”",
                potential_answers: "fever; leprosy; cleansed,spoken; synagogue; cleansed,spoken; leprosy; cleansed,spoken; leprosy; searched",
                actual_answer: "spoken; leprosy; cleansed"
            },
            // Mark 1:43
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 1:43, “And He strictly ___[BREAK]him and sent him ___ at ___,”",
                potential_answers: "served; away; once,warned; wild; once,warned; away; taught,warned; away; once",
                actual_answer: "warned; away; once"
            },
            // Mark 2:3
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:3, by how many men was[BREAK]the paralytic carried?",
                potential_answers: "two,four,six,ten",
                actual_answer: "four"
            },
            // Mark 2:4
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:4, what did they do to[BREAK]bring the paralytic to Jesus?",
                potential_answers: "a. uncovered the roof,b. let down the bed,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // Mark 2:7
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:7, ““Why does this Man[BREAK]speak ___ like this? Who can ___[BREAK]sins but ___ alone?””",
                potential_answers: "scribes; forgive; god,blasphemies; unshrunk; god,blasphemies; forgive; one,blasphemies; forgive; god",
                actual_answer: "blasphemies; forgive; god"
            },
            // Mark 2:11
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:11, ““I say to you, ___,[BREAK]take up your ___, and go to your[BREAK]___.””",
                potential_answers: "room; bed; house,arise; sick; house,arise; bed; house,arise; bed; away",
                actual_answer: "arise; bed; house"
            },
            // Mark 2:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:13, “Then He went out[BREAK]again by the ___; and all the ___[BREAK]came to Him, and He ___ them.”",
                potential_answers: "end; multitude; taught,sea; multitude; taught,sea; repentance; taught,sea; multitude; fast",
                actual_answer: "sea; multitude; taught"
            },
            // Mark 2:14
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:14, whom did Jesus see[BREAK]sitting at the tax office?",
                potential_answers: "zacchaeus,nathanael,philip,levi",
                actual_answer: "levi"
            },
            // Mark 2:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:24, “And the ___ said to[BREAK]Him, “Look, why do they do what is[BREAK]not ___ on the ___?””",
                potential_answers: "alphaeus; lawful; sabbath,pharisees; power; sabbath,pharisees; lawful; jerusalem,pharisees; lawful; sabbath",
                actual_answer: "pharisees; lawful; sabbath"
            },
            // Mark 2:27
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:27, what did Jesus say[BREAK]was made for man?",
                potential_answers: "the temple,the law,the passover,the sabbath",
                actual_answer: "the sabbath"
            }
        ], // end of Mark - level 4
        [ // Mark - level 5
            // Mark 2:28
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 2:28, “Therefore the Son of[BREAK]___ is also ___ of the ___.””",
                potential_answers: "god; lord; sabbath,man; levi; sabbath,man; lord; sabbath,man; lord; galilee",
                actual_answer: "man; lord; sabbath"
            },
            // Mark 3:2
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:2, on what day did they[BREAK]watch to see if He would heal?",
                potential_answers: "on the passover,on the day of atonement,on the sabbath,on the feast of weeks",
                actual_answer: "on the sabbath"
            },
            // Mark 3:3
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:3, “And He said to the[BREAK]man who had the ___ hand, “___[BREAK]___.””",
                potential_answers: "plotted; step; forward,withered; sidon; forward,withered; step; forward,withered; step; unclean",
                actual_answer: "withered; step; forward"
            },
            // Mark 3:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:10, “For He ___ many, so[BREAK]that as many as had ___ pressed[BREAK]about Him to ___ Him.”",
                potential_answers: "wanted; afflictions; touch,healed; brothers; touch,healed; afflictions; touch,healed; afflictions; spirit",
                actual_answer: "healed; afflictions; touch"
            },
            // Mark 3:12
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:12, “But He ___ warned[BREAK]them that they should not make Him[BREAK]___.”",
                potential_answers: "immediately; known,sternly; life,strictly; down,sternly; known",
                actual_answer: "sternly; known"
            },
            // Mark 3:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:13, “And He went up on[BREAK]the ___ and called to Him those He[BREAK]Himself ___. And they ___ to Him.”",
                potential_answers: "unclean; wanted; came,mountain; seed; came,mountain; wanted; lawful,mountain; wanted; came",
                actual_answer: "mountain; wanted; came"
            },
            // Mark 3:14
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:14, how many did Jesus[BREAK]appoint that they might be with[BREAK]Him?",
                potential_answers: "seven,ten,twelve,seventy",
                actual_answer: "twelve"
            },
            // Mark 3:15
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:15, “and to have ___ to[BREAK]heal ___ and to cast out ___:”",
                potential_answers: "power; sicknesses; demons,will; sicknesses; demons,power; hardness; demons,power; sicknesses; ears",
                actual_answer: "power; sicknesses; demons"
            },
            // Mark 3:16
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:16, “___, to whom He gave[BREAK]the name ___;”",
                potential_answers: "tyre; peter,simon; spirit,step; satan,simon; peter",
                actual_answer: "simon; peter"
            },
            // Mark 3:17
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:17, what name did Jesus[BREAK]give to James and John?",
                potential_answers: "barnabas,bartimaeus,boanerges,beelzebub",
                actual_answer: "boanerges"
            }
        ], // end of Mark - level 5
        [ // Mark - level 6
            // Mark 3:20
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:20, “Then the ___ came[BREAK]together again, so that they could[BREAK]not so much as eat ___.”",
                potential_answers: "mountain; bread,multitude; bread,multitude; mother,plunder; silent",
                actual_answer: "multitude; bread"
            },
            // Mark 3:22
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:22, by whom did the[BREAK]scribes say Jesus casts out demons?",
                potential_answers: "the ruler of the synagogue,the chief priests,the ruler of the demons,the high priest",
                actual_answer: "the ruler of the demons"
            },
            // Mark 3:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:23, “So He called them to[BREAK]Himself and said to them in ___:[BREAK]“How can ___ cast out ___?”",
                potential_answers: "brothers; satan; satan,parables; spirit; satan,parables; satan; step,parables; satan; satan",
                actual_answer: "parables; satan; satan"
            },
            // Mark 3:24-25
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:24-25, what cannot stand[BREAK]if it is divided against itself?",
                potential_answers: "a. a kingdom,b. a house,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // Mark 3:25
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:25, “And if a ___ is ___[BREAK]against itself, that house cannot[BREAK]___.”",
                potential_answers: "mother; divided; stand,house; withered; stand,house; divided; circle,house; divided; stand",
                actual_answer: "house; divided; stand"
            },
            // Mark 3:26
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:26, “And if ___ has risen[BREAK]up against himself, and is ___, he[BREAK]cannot stand, but has an ___.”",
                potential_answers: "satan; divided; end,jordan; divided; end,satan; hundred; end,satan; divided; day",
                actual_answer: "satan; divided; end"
            },
            // Mark 3:29
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:29, whoever blasphemes[BREAK]against whom never has forgiveness?",
                potential_answers: "the high priest,the scribes,the pharisees,the holy spirit",
                actual_answer: "the holy spirit"
            },
            // Mark 3:30
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:30, “because they said,[BREAK]“He has an ___ ___.””",
                potential_answers: "unclean; spirit,multitude; spirit,unclean; known,synagogue; mother",
                actual_answer: "unclean; spirit"
            },
            // Mark 3:31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:31, “Then His ___ and His[BREAK]___ came, and standing ___ they[BREAK]sent to Him, calling Him.”",
                potential_answers: "hardness; mother; outside,brothers; mother; outside,brothers; stand; outside,brothers; mother; multitude",
                actual_answer: "brothers; mother; outside"
            },
            // Mark 3:33
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:33, “But He answered[BREAK]them, saying, “___ is My ___, or My[BREAK]___?””",
                potential_answers: "god; mother; brothers,who; evil; brothers,who; mother; sicknesses,who; mother; brothers",
                actual_answer: "who; mother; brothers"
            }
        ], // end of Mark - level 6
        [ // Mark - level 7
            // Mark 3:35
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 3:35, who did Jesus say is[BREAK]His brother and sister and mother?",
                potential_answers: "whoever keeps the sabbath,whoever does the will of god,whoever offers sacrifices,whoever fasts often",
                actual_answer: "whoever does the will of god"
            },
            // Mark 4:2
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:2, “Then He ___ them many[BREAK]things by ___, and said to them in[BREAK]His ___:”",
                potential_answers: "hear; parables; teaching,taught; afflictions; teaching,taught; parables; perishing,taught; parables; teaching",
                actual_answer: "taught; parables; teaching"
            },
            // Mark 4:3
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:3, ““Listen! Behold, a[BREAK]___ went out to ___.”",
                potential_answers: "sower; sow,good; sow,sower; day,basket; sea",
                actual_answer: "sower; sow"
            },
            // Mark 4:7
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:7, “And some seed fell[BREAK]among ___; and the thorns grew up[BREAK]and ___ it, and it yielded no ___.”",
                potential_answers: "riches; choked; crop,thorns; choked; crop,thorns; wanted; crop,thorns; choked; kept",
                actual_answer: "thorns; choked; crop"
            },
            // Mark 4:8
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:8, what did the seed that[BREAK]fell on good ground yield?",
                potential_answers: "a. thirtyfold,b. sixty,c. a hundred,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // Mark 4:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:9, “And He said to them,[BREAK]“He who has ___ to ___, let him[BREAK]hear!””",
                potential_answers: "thorns; hear,ears; lamp,ears; hear,grows; side",
                actual_answer: "ears; hear"
            },
            // Mark 4:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:10, “But when He was ___,[BREAK]those around Him with the ___ asked[BREAK]Him about the ___.”",
                potential_answers: "alone; twelve; parable,good; twelve; parable,alone; accept; parable,alone; twelve; stumble",
                actual_answer: "alone; twelve; parable"
            },
            // Mark 4:14
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:14, “The ___ sows the[BREAK]___.”",
                potential_answers: "sower; seed,reaper; word,farmer; wheat,sower; word",
                actual_answer: "sower; word"
            },
            // Mark 4:14
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:14, what does the sower[BREAK]sow?",
                potential_answers: "wheat,barley,mustard seed,the word",
                actual_answer: "the word"
            },
            // Mark 4:18
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:18, “Now these are the[BREAK]ones sown among ___; they are the[BREAK]ones who ___ the word,”",
                potential_answers: "birds; hear,thorns; head,thorns; hear,yields; kept",
                actual_answer: "thorns; hear"
            }
        ], // end of Mark - level 7
        [ // Mark - level 8
            // Mark 4:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:23, “If anyone has ___ to[BREAK]___, let him ___.”",
                potential_answers: "ears; hear; hear,herbs; hear; hear,ears; shade; hear,ears; hear; alone",
                actual_answer: "ears; hear; hear"
            },
            // Mark 4:26
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:26, “And He said, “The[BREAK]___ of God is as if a man should[BREAK]___ ___ on the ground,”",
                potential_answers: "persecution; scatter; seed,kingdom; understand; seed,kingdom; scatter; ceased,kingdom; scatter; seed",
                actual_answer: "kingdom; scatter; seed"
            },
            // Mark 4:30-31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:30-31, what did Jesus say[BREAK]the kingdom of God is like?",
                potential_answers: "leaven,a dragnet,treasure hidden in a field,a mustard seed",
                actual_answer: "a mustard seed"
            },
            // Mark 4:33
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:33, “And with many such[BREAK]___ He spoke the ___ to them as[BREAK]they were able to hear it.”",
                potential_answers: "desires; word,parables; secret,parables; word,hardness; choke",
                actual_answer: "parables; word"
            },
            // Mark 4:38
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:38, what was Jesus doing[BREAK]in the stern of the boat?",
                potential_answers: "asleep on a pillow,steering the boat,praying alone,casting a net",
                actual_answer: "asleep on a pillow"
            },
            // Mark 4:39
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:39, what did Jesus say to[BREAK]the sea?",
                potential_answers: "be still and know,peace be still,fear not,come out of him",
                actual_answer: "peace be still"
            },
            // Mark 4:40
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 4:40, “But He said to them,[BREAK]“Why are you so ___? How is it that[BREAK]you have no ___?””",
                potential_answers: "whoever; faith,fearful; able,fearful; faith,windstorm; sprout",
                actual_answer: "fearful; faith"
            },
            // Mark 5:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:5, what did the man do[BREAK]night and day in the tombs?",
                potential_answers: "a. crying out,b. cutting himself with stones,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // Mark 5:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:9, when Jesus asked his[BREAK]name, what did the man answer?",
                potential_answers: "abaddon,beelzebub,mammon,legion",
                actual_answer: "legion"
            },
            // Mark 5:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:13, into what did the[BREAK]unclean spirits enter?",
                potential_answers: "the sheep,the goats,the swine,the camels",
                actual_answer: "the swine"
            }
        ], // end of Mark - level 8
        [ // Mark - level 9
            // Mark 5:22
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:22, Jairus was one of the[BREAK]rulers of what?",
                potential_answers: "the synagogue,the temple,the council,the city",
                actual_answer: "the synagogue"
            },
            // Mark 5:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:24, “So Jesus went with[BREAK]___, and a great ___ followed Him[BREAK]and ___ Him.”",
                potential_answers: "him; multitude; thronged,age; multitude; thronged,him; affliction; thronged,him; multitude; increased",
                actual_answer: "him; multitude; thronged"
            },
            // Mark 5:25
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:25, for how many years[BREAK]had the woman had a flow of blood?",
                potential_answers: "seven years,twelve years,eighteen years,thirty-eight years",
                actual_answer: "twelve years"
            },
            // Mark 5:27
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:27, what did the woman[BREAK]touch when she came behind Him?",
                potential_answers: "his hand,his feet,his sandal,his garment",
                actual_answer: "his garment"
            },
            // Mark 5:28
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:28, “If only I may ___[BREAK]His ___, I shall be made ___.”",
                potential_answers: "touch; clothes; well,touch; hands; whole,see; face; clean,kiss; feet; well",
                actual_answer: "touch; clothes; well"
            },
            // Mark 5:31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:31, “You see the ___[BREAK]thronging You, and You say, ‘Who[BREAK]___ Me?’”",
                potential_answers: "daughter; touched,multitude; astonished,implore; deserted,multitude; touched",
                actual_answer: "multitude; touched"
            },
            // Mark 5:32
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:32, “And He looked ___ to[BREAK]see her who had done this ___.”",
                potential_answers: "truth; thing,around; thing,around; saying,wept; doing",
                actual_answer: "around; thing"
            },
            // Mark 5:41
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 5:41, what did Jesus say as[BREAK]He took the child by the hand?",
                potential_answers: "ephphatha,talitha cumi,eloi eloi,abba father",
                actual_answer: "talitha cumi"
            },
            // Mark 6:1
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:1, “He went out from[BREAK]there and came to His ___ ___, and[BREAK]His ___ followed Him.”",
                potential_answers: "not; country; disciples,own; multitude; disciples,own; country; disciples,own; country; relatives",
                actual_answer: "own; country; disciples"
            },
            // Mark 6:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:6, what did Jesus marvel[BREAK]at in His own country?",
                potential_answers: "their wealth,their unbelief,their wisdom,their kindness",
                actual_answer: "their unbelief"
            }
        ], // end of Mark - level 9
        [ // Mark - level 10
            // Mark 6:7
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:7, how did Jesus begin to[BREAK]send out the twelve?",
                potential_answers: "one by one,two by two,three by three,six by six",
                actual_answer: "two by two"
            },
            // Mark 6:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:9, “Wear ___, and not to[BREAK]put on ___ ___.”",
                potential_answers: "marketplaces; two; tunics,sandals; eat; tunics,sandals; two; tunics,sandals; two; loaves",
                actual_answer: "sandals; two; tunics"
            },
            // Mark 6:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:10, “In whatever place[BREAK]you enter a ___, stay there till[BREAK]you ___ from that ___.”",
                potential_answers: "heaven; depart; place,house; depart; place,house; twelve; place,house; depart; dust",
                actual_answer: "house; depart; place"
            },
            // Mark 6:12
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:12, “So they went ___ and[BREAK]___ that people should ___.”",
                potential_answers: "ask; preached; repent,out; crossed; repent,out; preached; bread,out; preached; repent",
                actual_answer: "out; preached; repent"
            },
            // Mark 6:16
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:16, “This is ___, whom I[BREAK]___; he has been raised from the[BREAK]___!”",
                potential_answers: "john; beheaded; dead,mary; beheaded; dead,john; recognized; dead,john; beheaded; sick",
                actual_answer: "john; beheaded; dead"
            },
            // Mark 6:18
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:18, “It is not ___ for[BREAK]you to have your ___’s ___.”",
                potential_answers: "lawful; brother; wife,kill; brother; wife,lawful; brought; wife,lawful; brother; twelve",
                actual_answer: "lawful; brother; wife"
            },
            // Mark 6:19
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:19, “Therefore ___ held[BREAK]it against him and wanted to ___[BREAK]him, but she could ___.”",
                potential_answers: "herodias; kill; not,thaddaeus; kill; not,herodias; haste; not,herodias; kill; hem",
                actual_answer: "herodias; kill; not"
            },
            // Mark 6:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:23, “He also ___ to her,[BREAK]“Whatever you ask me, I will give[BREAK]you, up to ___ my ___.””",
                potential_answers: "swore; half; kingdom,prison; half; kingdom,swore; teach; kingdom,swore; half; tolerable",
                actual_answer: "swore; half; kingdom"
            },
            // Mark 6:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:24, what did Herodias[BREAK]tell her daughter to ask for?",
                potential_answers: "the head of john the baptist,up to half my kingdom,the release of john,whatever you want",
                actual_answer: "the head of john the baptist"
            },
            // Mark 6:25
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:25, “I want you to give[BREAK]me at ___ the head of John the ___[BREAK]on a ___.”",
                potential_answers: "lawful; baptist; platter,once; bethsaida; platter,once; baptist; platter,once; baptist; multitude",
                actual_answer: "once; baptist; platter"
            }
        ], // end of Mark - level 10
        [ // Mark - level 11
            // Mark 6:29
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:29, “When his ___ heard[BREAK]of it, they came and took away his[BREAK]___ and laid it in a ___.”",
                potential_answers: "apostles; corpse; tomb,disciples; spent; tomb,disciples; corpse; boat,disciples; corpse; tomb",
                actual_answer: "disciples; corpse; tomb"
            },
            // Mark 6:31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:31, “Come aside by[BREAK]yourselves to a ___ place and ___ a[BREAK]___.”",
                potential_answers: "deserted; rest; while,beheaded; rest; while,deserted; sorry; while,deserted; rest; sick",
                actual_answer: "deserted; rest; while"
            },
            // Mark 6:32
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:32, “They departed to a[BREAK]___ place in the ___ by ___.”",
                potential_answers: "deserted; boat; themselves,anointed; boat; themselves,deserted; aside; themselves,deserted; boat; villages",
                actual_answer: "deserted; boat; themselves"
            },
            // Mark 6:33
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:33, “The multitudes saw[BREAK]them ___, and many knew Him and ran[BREAK]there on ___ from all the ___.”",
                potential_answers: "teaching; foot; cities,departing; sick; cities,departing; foot; hands,departing; foot; cities",
                actual_answer: "departing; foot; cities"
            },
            // Mark 6:34
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:34, “was moved with ___[BREAK]for them, because they were like[BREAK]___ not having a ___.”",
                potential_answers: "journey; sheep; shepherd,compassion; staff; shepherd,compassion; sheep; daughter,compassion; sheep; shepherd",
                actual_answer: "compassion; sheep; shepherd"
            },
            // Mark 6:35
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:35, “This is a ___ place,[BREAK]and already the ___ is ___.”",
                potential_answers: "married; hour; late,deserted; wind; late,deserted; hour; sheep,deserted; hour; late",
                actual_answer: "deserted; hour; late"
            },
            // Mark 6:39
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:39, “He commanded them to[BREAK]make them all sit down in ___ on[BREAK]the ___ ___.”",
                potential_answers: "loaves; green; grass,groups; known; grass,groups; green; grass,groups; green; oaths",
                actual_answer: "groups; green; grass"
            },
            // Mark 6:40
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:40, “They sat down in[BREAK]___, in ___ and in ___.”",
                potential_answers: "grass; hundreds; fifties,ranks; spirits; fifties,ranks; hundreds; fifties,ranks; hundreds; marketplaces",
                actual_answer: "ranks; hundreds; fifties"
            },
            // Mark 6:41
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:41, what did Jesus take[BREAK]before He looked up to heaven?",
                potential_answers: "the seven loaves and a few fish,the two loaves and the five fish,the five loaves and the two fish,the twelve loaves and the fish",
                actual_answer: "the five loaves and the two fish"
            },
            // Mark 6:42
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:42, “They ___ ___ and[BREAK]were ___.”",
                potential_answers: "all; ate; filled,out; ate; filled,all; ask; filled,all; ate; healed",
                actual_answer: "all; ate; filled"
            }
        ], // end of Mark - level 11
        [ // Mark - level 12
            // Mark 6:43
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:43, “They took up ___[BREAK]baskets full of ___ and of the[BREAK]___.”",
                potential_answers: "twelve; fragments; fish,kill; fragments; fish,twelve; villages; fish,twelve; fragments; bread",
                actual_answer: "twelve; fragments; fish"
            },
            // Mark 6:44
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:44, “Those who had eaten[BREAK]the ___ were about ___ ___ men.”",
                potential_answers: "grass; five; thousand,loaves; five; thousand,loaves; repent; thousand,loaves; five; shepherd",
                actual_answer: "loaves; five; thousand"
            },
            // Mark 6:45
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:45, “He made His ___ get[BREAK]into the ___ and go before Him to[BREAK]the other side, to ___.”",
                potential_answers: "sandals; boat; bethsaida,disciples; boat; bethsaida,disciples; fish; bethsaida,disciples; boat; baptist",
                actual_answer: "disciples; boat; bethsaida"
            },
            // Mark 6:46
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:46, “When He had sent[BREAK]them ___, He departed to the ___ to[BREAK]___.”",
                potential_answers: "bread; mountain; pray,away; synagogue; pray,away; mountain; pray,away; mountain; cheer",
                actual_answer: "away; mountain; pray"
            },
            // Mark 6:47
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:47, “Now when ___ came,[BREAK]the boat was in the ___ of the sea;[BREAK]and He was ___ on the land.”",
                potential_answers: "evening; middle; alone,departing; middle; alone,evening; fourth; alone,evening; middle; pray",
                actual_answer: "evening; middle; alone"
            },
            // Mark 6:48
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:48, about what watch of[BREAK]the night did Jesus come to them?",
                potential_answers: "the first watch,the second watch,the third watch,the fourth watch",
                actual_answer: "the fourth watch"
            },
            // Mark 6:49
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:49, “When they saw Him[BREAK]___ on the ___, they supposed it[BREAK]was a ___, and cried out.”",
                potential_answers: "teaching; sea; ghost,walking; sea; ghost,walking; not; ghost,walking; sea; head",
                actual_answer: "walking; sea; ghost"
            },
            // Mark 6:50
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:50, “Be of good ___! It[BREAK]is ___; do not be ___.”",
                potential_answers: "courage; i; afraid,cheer; he; troubled,cheer; i; afraid,comfort; i; ashamed",
                actual_answer: "cheer; i; afraid"
            },
            // Mark 6:53
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:53, “When they had ___[BREAK]over, they came to the land of ___[BREAK]and ___ there.”",
                potential_answers: "married; gennesaret; anchored,crossed; baptist; anchored,crossed; gennesaret; astonished,crossed; gennesaret; anchored",
                actual_answer: "crossed; gennesaret; anchored"
            },
            // Mark 6:54
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 6:54, “When they came out[BREAK]of the ___, immediately the ___ ___[BREAK]Him.”",
                potential_answers: "land; people; recognized,boat; people; recognized,boat; before; recognized,boat; people; followed",
                actual_answer: "boat; people; recognized"
            }
        ], // end of Mark - level 12
        [ // Mark - level 13
            // Mark 7:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:5, how did the Pharisees[BREAK]say the disciples eat bread?",
                potential_answers: "with tax collectors and sinners,on the sabbath day,with unwashed hands,without giving thanks",
                actual_answer: "with unwashed hands"
            },
            // Mark 7:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:9, “He said to them, “All[BREAK]too well you ___ the ___ of God,[BREAK]that you may keep your ___.”",
                potential_answers: "spirit; commandment; tradition,reject; commandment; tradition,reject; multitude; tradition,reject; commandment; blasphemy",
                actual_answer: "reject; commandment; tradition"
            },
            // Mark 7:11
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:11, what does the word[BREAK]Corban mean?",
                potential_answers: "a feast day,a gift to god,a holy day,a tradition of the elders",
                actual_answer: "a gift to god"
            },
            // Mark 7:12
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:12, “then you no longer[BREAK]let him do ___ for his ___ or his[BREAK]___,”",
                potential_answers: "anything; father; mother,walking; father; mother,anything; defile; mother,anything; father; within",
                actual_answer: "anything; father; mother"
            },
            // Mark 7:14
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:14, “When He had called[BREAK]all the ___ to Himself, He said to[BREAK]them, “___ Me, everyone, and ___:”",
                potential_answers: "tradition; hear; understand,multitude; greek; understand,multitude; hear; understand,multitude; hear; stomach",
                actual_answer: "multitude; hear; understand"
            },
            // Mark 7:15
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:15, what are the things[BREAK]that defile a man?",
                potential_answers: "whatever enters a man from[BREAK]outside,the tradition of the elders,touching a dead body,the things which come out of him",
                actual_answer: "the things which come out of him"
            },
            // Mark 7:16
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:16, “If anyone has ___ to[BREAK]hear, let him ___!””",
                potential_answers: "curses; hear,ears; hidden,comes; defile,ears; hear",
                actual_answer: "ears; hear"
            },
            // Mark 7:20
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:20, “And He said, “What[BREAK]___ out of a man, that ___ a man.”",
                potential_answers: "comes; defiles,dogs; defiles,comes; scribes,enters; vessels",
                actual_answer: "comes; defiles"
            },
            // Mark 7:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:23, “All these ___ things[BREAK]come from ___ and ___ a man.””",
                potential_answers: "deceit; within; defile,evil; within; defile,evil; effect; defile,evil; within; aside",
                actual_answer: "evil; within; defile"
            },
            // Mark 7:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:24, to the region of what[BREAK]two cities did Jesus go?",
                potential_answers: "sodom and gomorrah,jericho and bethany,bethsaida and capernaum,tyre and sidon",
                actual_answer: "tyre and sidon"
            }
        ], // end of Mark - level 13
        [ // Mark - level 14
            // Mark 7:29
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:29, “Then He said to her,[BREAK]“For this ___ go your way; the ___[BREAK]has gone out of your ___.””",
                potential_answers: "eating; demon; daughter,saying; fault; daughter,saying; demon; daughter,saying; demon; marketplace",
                actual_answer: "saying; demon; daughter"
            },
            // Mark 7:34
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 7:34, what did Jesus say to[BREAK]the deaf man?",
                potential_answers: "ephphatha,talitha cumi,rabboni,abba",
                actual_answer: "ephphatha"
            },
            // Mark 8:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:5, how many loaves did[BREAK]the disciples say they had?",
                potential_answers: "five,seven,twelve,three",
                actual_answer: "seven"
            },
            // Mark 8:7
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:7, “They also had a few[BREAK]___ ___; and having ___ them, He[BREAK]said to set them also before them.”",
                potential_answers: "small; fish; blessed,give; fish; blessed,small; blind; blessed,small; fish; reasoned",
                actual_answer: "small; fish; blessed"
            },
            // Mark 8:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:9, “Now those who had ___[BREAK]were about four ___. And He ___[BREAK]them away,”",
                potential_answers: "broke; thousand; sent,eaten; exchange; sent,eaten; thousand; boat,eaten; thousand; sent",
                actual_answer: "eaten; thousand; sent"
            },
            // Mark 8:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:10, “immediately got into[BREAK]the ___ with His ___, and came to[BREAK]the region of ___.”",
                potential_answers: "hand; disciples; dalmanutha,boat; fragments; dalmanutha,boat; disciples; galilee,boat; disciples; dalmanutha",
                actual_answer: "boat; disciples; dalmanutha"
            },
            // Mark 8:15
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:15, beware of the leaven[BREAK]of the Pharisees and the leaven of[BREAK]whom?",
                potential_answers: "pilate,caiaphas,herod,the sadducees",
                actual_answer: "herod"
            },
            // Mark 8:16
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:16, “And they ___ among[BREAK]themselves, saying, “It is because[BREAK]we have no ___.””",
                potential_answers: "restored; bread,reasoned; loaf,reasoned; bread,continued; town",
                actual_answer: "reasoned; bread"
            },
            // Mark 8:20
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:20, how many large[BREAK]baskets of fragments were taken up[BREAK]after the four thousand?",
                potential_answers: "twelve,seven,five,four",
                actual_answer: "seven"
            },
            // Mark 8:21
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:21, “So He ___ to them,[BREAK]“How is it you do not ___?””",
                potential_answers: "people; understand,said; multitude,said; understand,lose; perceive",
                actual_answer: "said; understand"
            }
        ], // end of Mark - level 14
        [ // Mark - level 15
            // Mark 8:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:24, “I see ___ like ___,[BREAK]___.”",
                potential_answers: "men; trees; standing,angels; trees; walking,men; trees; walking,men; stones; walking",
                actual_answer: "men; trees; walking"
            },
            // Mark 8:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:24, what did the blind[BREAK]man say he saw?",
                potential_answers: "a great light,nothing at all,men like trees walking,angels descending",
                actual_answer: "men like trees walking"
            },
            // Mark 8:28
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:28, “So they answered,[BREAK]“John the ___; but some say, ___;[BREAK]and others, one of the ___.””",
                potential_answers: "baptist; elijah; prophets,bethsaida; elijah; prophets,baptist; seven; prophets,baptist; elijah; disciples",
                actual_answer: "baptist; elijah; prophets"
            },
            // Mark 8:29
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:29, who did Peter answer[BREAK]that Jesus is?",
                potential_answers: "the christ,john the baptist,elijah,one of the prophets",
                actual_answer: "the christ"
            },
            // Mark 8:30
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:30, “Then He ___ ___ them[BREAK]that they should tell no one about[BREAK]Him.”",
                potential_answers: "clearly; warned,strictly; sighed,suddenly; begged,strictly; warned",
                actual_answer: "strictly; warned"
            },
            // Mark 8:32
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:32, “He spoke this word[BREAK]___. Then Peter took Him ___ and[BREAK]began to ___ Him.”",
                potential_answers: "gladly; aside; rebuke,openly; aside; rebuke,openly; boat; rebuke,openly; aside; faint",
                actual_answer: "openly; aside; rebuke"
            },
            // Mark 8:33
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:33, what did Jesus say to[BREAK]Peter when He rebuked him?",
                potential_answers: "depart from me,go your way,get behind me satan,peace be still",
                actual_answer: "get behind me satan"
            },
            // Mark 8:34
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:34, what must one do who[BREAK]desires to come after Jesus?",
                potential_answers: "a. deny himself,b. take up his cross,c. follow me,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // Mark 8:37
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 8:37, “Or what will a man[BREAK]___ in ___ for his soul?”",
                potential_answers: "hear; exchange,give; remember,eaten; thousand,give; exchange",
                actual_answer: "give; exchange"
            },
            // Mark 9:2
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:2, whom did Jesus take[BREAK]and lead up a high mountain?",
                potential_answers: "peter andrew and james,peter james and john,james john and philip,peter thomas and john",
                actual_answer: "peter james and john"
            }
        ], // end of Mark - level 15
        [ // Mark - level 16
            // Mark 9:4
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:4, who appeared to them[BREAK]with Moses?",
                potential_answers: "isaiah,elijah,samuel,david",
                actual_answer: "elijah"
            },
            // Mark 9:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:5, what did Peter say[BREAK]they should make?",
                potential_answers: "three tabernacles,two altars,three pillars,a house of prayer",
                actual_answer: "three tabernacles"
            },
            // Mark 9:7
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:7, “This is My ___ ___.[BREAK]___ Him!”",
                potential_answers: "chosen; servant; follow,beloved; servant; obey,beloved; son; hear,only; son; hear",
                actual_answer: "beloved; son; hear"
            },
            // Mark 9:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:24, what did the father[BREAK]of the child cry out with tears?",
                potential_answers: "if you can believe,have compassion on us,lord i believe; help my unbelief,let him come to me",
                actual_answer: "lord i believe; help my unbelief"
            },
            // Mark 9:27
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:27, “But Jesus took him[BREAK]by the ___ and lifted him ___, and[BREAK]he ___.”",
                potential_answers: "hand; up; arose,foot; up; arose,hand; eye; arose,hand; up; salt",
                actual_answer: "hand; up; arose"
            },
            // Mark 9:29
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:29, this kind can come[BREAK]out by nothing but what?",
                potential_answers: "a. prayer,b. fasting,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // Mark 9:30
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:30, “Then they ___ from[BREAK]there and passed through ___, and[BREAK]He did not want anyone to ___ it.”",
                potential_answers: "beloved; galilee; know,departed; galilee; know,departed; rabboni; know,departed; galilee; cast",
                actual_answer: "departed; galilee; know"
            },
            // Mark 9:32
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:32, “But they did not ___[BREAK]this ___, and were ___ to ask Him.”",
                potential_answers: "sacrifice; saying; afraid,understand; living; afraid,understand; saying; afraid,understand; saying; fire",
                actual_answer: "understand; saying; afraid"
            },
            // Mark 9:34
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:34, what had they[BREAK]disputed among themselves on the[BREAK]road?",
                potential_answers: "who would sit at his right hand,who had the most faith,who carried the money,who would be the greatest",
                actual_answer: "who would be the greatest"
            },
            // Mark 9:35
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:35, “If anyone desires to[BREAK]be ___, he shall be ___ of all and[BREAK]___ of all.”",
                potential_answers: "first; last; servant,arose; last; servant,first; know; servant,first; last; sacrifice",
                actual_answer: "first; last; servant"
            }
        ], // end of Mark - level 16
        [ // Mark - level 17
            // Mark 9:40
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:40, “For he who is not[BREAK]___ us is on our ___.”",
                potential_answers: "stumble; side,against; side,against; sent,servant; afraid",
                actual_answer: "against; side"
            },
            // Mark 9:42
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:42, what would be better[BREAK]hung around his neck than causing a[BREAK]little one to stumble?",
                potential_answers: "a yoke,a millstone,a heavy chain,a talent of gold",
                actual_answer: "a millstone"
            },
            // Mark 9:49
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 9:49, “For everyone will be[BREAK]seasoned with ___, and every ___[BREAK]will be seasoned with ___.”",
                potential_answers: "taste; sacrifice; salt,fire; sacrifice; salt,fire; millstone; salt,fire; sacrifice; house",
                actual_answer: "fire; sacrifice; salt"
            },
            // Mark 10:3
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:3, “And He answered and[BREAK]said to them, “What did ___ ___[BREAK]you?””",
                potential_answers: "moses; command,olives; command,moses; scourge,jews; hundredfold",
                actual_answer: "moses; command"
            },
            // Mark 10:4
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:4, “They said, “Moses[BREAK]___ a man to write a certificate of[BREAK]___, and to ___ her.””",
                potential_answers: "astonished; divorce; dismiss,permitted; divorce; dismiss,permitted; eternal; dismiss,permitted; divorce; divorces",
                actual_answer: "permitted; divorce; dismiss"
            },
            // Mark 10:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:6, “But from the ___ of[BREAK]the creation, God ‘made them ___[BREAK]and ___.’”",
                potential_answers: "beginning; male; female,fasting; male; female,beginning; house; female,beginning; male; want",
                actual_answer: "beginning; male; female"
            },
            // Mark 10:8
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:8, what did Jesus say[BREAK]the two shall become?",
                potential_answers: "one family,one flesh,one house,one spirit",
                actual_answer: "one flesh"
            },
            // Mark 10:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:10, “In the ___ His ___[BREAK]also asked Him again about the same[BREAK]___.”",
                potential_answers: "touch; disciples; matter,house; disciples; matter,house; marries; matter,house; disciples; lawful",
                actual_answer: "house; disciples; matter"
            },
            // Mark 10:11
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:11, “So He said to them,[BREAK]“Whoever ___ his wife and ___[BREAK]another commits ___ against her.”",
                potential_answers: "possessions; marries; adultery,divorces; marries; adultery,divorces; scribes; adultery,divorces; marries; hundredfold",
                actual_answer: "divorces; marries; adultery"
            },
            // Mark 10:12
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:12, “And if a ___[BREAK]divorces her ___ and marries[BREAK]another, she commits ___.””",
                potential_answers: "many; husband; adultery,woman; husband; adultery,woman; impossible; adultery,woman; husband; possible",
                actual_answer: "woman; husband; adultery"
            }
        ], // end of Mark - level 17
        [ // Mark - level 18
            // Mark 10:14
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:14, whom did Jesus say[BREAK]to let come to Him?",
                potential_answers: "the poor widows,the rich men,the scribes,the little children",
                actual_answer: "the little children"
            },
            // Mark 10:16
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:16, “And He took them up[BREAK]in His ___, laid His ___ on them,[BREAK]and ___ them.”",
                potential_answers: "demons; hands; blessed,arms; things; blessed,arms; hands; betrayed,arms; hands; blessed",
                actual_answer: "arms; hands; blessed"
            },
            // Mark 10:18
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:18, “So Jesus said to[BREAK]him, “Why do you call Me ___? No[BREAK]one is good but ___, that is, ___.”",
                potential_answers: "more; one; god,good; son; god,good; one; god,good; one; man",
                actual_answer: "good; one; god"
            },
            // Mark 10:20
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:20, “And he answered and[BREAK]said to Him, “___, all these things[BREAK]I have ___ from my ___.””",
                potential_answers: "teacher; kept; youth,jerusalem; kept; youth,teacher; ransom; youth,teacher; kept; glory",
                actual_answer: "teacher; kept; youth"
            },
            // Mark 10:22
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:22, how did the rich man[BREAK]go away?",
                potential_answers: "joyful,sorrowful,angry,indifferent",
                actual_answer: "sorrowful"
            },
            // Mark 10:25
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:25, what is easier to go[BREAK]through the eye of a needle?",
                potential_answers: "a lamb,an ox,a donkey,a camel",
                actual_answer: "a camel"
            },
            // Mark 10:26
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:26, “And they were[BREAK]greatly ___, saying among ___, “Who[BREAK]then can be ___?””",
                potential_answers: "blessed; themselves; saved,astonished; possessions; saved,astonished; themselves; saved,astonished; themselves; warned",
                actual_answer: "astonished; themselves; saved"
            },
            // Mark 10:28
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:28, “Then Peter began to[BREAK]say to Him, “See, we have ___ all[BREAK]and ___ You.””",
                potential_answers: "still; followed,left; followed,left; baptized,follow; permitted",
                actual_answer: "left; followed"
            },
            // Mark 10:31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:31, “But many who are[BREAK]___ will be ___, and the last[BREAK]___.””",
                potential_answers: "kill; last; first,first; lack; first,first; last; first,first; last; hard",
                actual_answer: "first; last; first"
            },
            // Mark 10:36
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:36, “And He said to[BREAK]them, “___ do you ___ Me to ___ for[BREAK]you?””",
                potential_answers: "what; want; do,rise; want; do,what; third; do,what; want; sad",
                actual_answer: "what; want; do"
            }
        ], // end of Mark - level 18
        [ // Mark - level 19
            // Mark 10:41
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:41, “And when the ___[BREAK]heard it, they began to be greatly[BREAK]___ with James and ___.”",
                potential_answers: "ten; displeased; john,sit; displeased; john,ten; rebuked; john,ten; displeased; judea",
                actual_answer: "ten; displeased; john"
            },
            // Mark 10:44
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:44, “And whoever of you[BREAK]desires to be ___ shall be ___ of[BREAK]all.”",
                potential_answers: "great; servant,first; master,chief; king,first; slave",
                actual_answer: "first; slave"
            },
            // Mark 10:45
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:45, the Son of Man came[BREAK]to give His life as what?",
                potential_answers: "a sacrifice for sin,a witness to all nations,a light to the gentiles,a ransom for many",
                actual_answer: "a ransom for many"
            },
            // Mark 10:50
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 10:50, “And throwing aside[BREAK]his ___, he ___ and came to Jesus.”",
                potential_answers: "command; rose,garment; glory,garment; rose,adultery; camel",
                actual_answer: "garment; rose"
            },
            // Mark 11:2
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:2, what would they find[BREAK]tied, on which no one has sat?",
                potential_answers: "a lamb,a camel,a colt,a horse",
                actual_answer: "a colt"
            },
            // Mark 11:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:5, “But some of those[BREAK]who ___ there said to them, “What[BREAK]are you doing, ___ the ___?””",
                potential_answers: "drive; loosing; colt,stood; loosing; colt,stood; praying; colt,stood; loosing; away",
                actual_answer: "stood; loosing; colt"
            },
            // Mark 11:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:6, “And they ___ to them[BREAK]just as Jesus had ___. So they let[BREAK]them ___.”",
                potential_answers: "temple; commanded; go,spoke; withered; go,spoke; commanded; go,spoke; commanded; ask",
                actual_answer: "spoke; commanded; go"
            },
            // Mark 11:7
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:7, “Then they ___ the[BREAK]colt to Jesus and threw their ___[BREAK]on it, and He ___ on it.”",
                potential_answers: "believe; clothes; sat,brought; trespasses; sat,brought; clothes; sat,brought; clothes; go",
                actual_answer: "brought; clothes; sat"
            },
            // Mark 11:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:9, what word did the[BREAK]crowd cry out?",
                potential_answers: "hallelujah,amen,maranatha,hosanna",
                actual_answer: "hosanna"
            },
            // Mark 11:12
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:12, “Now the next ___,[BREAK]when they had come out from ___, He[BREAK]was ___.”",
                potential_answers: "day; bethany; hungry,fig; bethany; hungry,day; jerusalem; hungry,day; bethany; heard",
                actual_answer: "day; bethany; hungry"
            }
        ], // end of Mark - level 19
        [ // Mark - level 20
            // Mark 11:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:13, what did Jesus find[BREAK]on the fig tree?",
                potential_answers: "nothing but leaves,ripe figs,withered branches,a bird's nest",
                actual_answer: "nothing but leaves"
            },
            // Mark 11:15
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:15, what did Jesus[BREAK]overturn belonging to those who[BREAK]sold doves?",
                potential_answers: "the tables,the seats,the cages,the altars",
                actual_answer: "the seats"
            },
            // Mark 11:17
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:17, what did Jesus say[BREAK]God's house shall be called?",
                potential_answers: "a house of sacrifice,a house of merchants,a house of prayer,a house of wisdom",
                actual_answer: "a house of prayer"
            },
            // Mark 11:19
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:19, “When ___ had ___,[BREAK]He went out of the ___.”",
                potential_answers: "loosing; come; city,evening; send; city,evening; come; city,evening; come; hungry",
                actual_answer: "evening; come; city"
            },
            // Mark 11:22
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:22, “Have ___ in ___.”",
                potential_answers: "hope; god,faith; jesus,love; god,faith; god",
                actual_answer: "faith; god"
            },
            // Mark 11:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:23, whoever says to what[BREAK]'Be removed and be cast into the[BREAK]sea'?",
                potential_answers: "this stone,this temple,this mountain,this city",
                actual_answer: "this mountain"
            },
            // Mark 11:26
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 11:26, “But if you do not[BREAK]___, neither will your ___ in[BREAK]heaven forgive your ___.””",
                potential_answers: "forgive; father; trespasses,authority; father; trespasses,forgive; rabbi; trespasses,forgive; father; disciples",
                actual_answer: "forgive; father; trespasses"
            },
            // Mark 12:3
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:3, “And they ___ him and[BREAK]___ him and sent him away ___.”",
                potential_answers: "seven; beat; empty-handed,took; beat; empty-handed,took; rise; empty-handed,took; beat; marveled",
                actual_answer: "took; beat; empty-handed"
            },
            // Mark 12:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:5, “And again he sent[BREAK]another, and him they ___; and many[BREAK]others, ___ some and ___ some.”",
                potential_answers: "heed; beating; killing,killed; beating; killing,killed; reasoning; killing,killed; beating; offspring",
                actual_answer: "killed; beating; killing"
            },
            // Mark 12:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:6, what did the owner[BREAK]say of the son he sent last?",
                potential_answers: "they will fear my servants,they will respect my son,they will honor the law,they will hear the prophets",
                actual_answer: "they will respect my son"
            }
        ], // end of Mark - level 20
        [ // Mark - level 21
            // Mark 12:11
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:11, “This was the Lord’s[BREAK]___, And it is ___ in our ___’?””",
                potential_answers: "saying; marvelous; eyes,doing; parables; eyes,doing; marvelous; eyes,doing; marvelous; angels",
                actual_answer: "doing; marvelous; eyes"
            },
            // Mark 12:16
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:16, whose image and[BREAK]inscription was on the denarius?",
                potential_answers: "caesar's,herod's,pilate's,david's",
                actual_answer: "caesar's"
            },
            // Mark 12:27
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:27, “He is not the God[BREAK]of the ___, but the God of the ___.[BREAK]You are therefore greatly ___.””",
                potential_answers: "seven; living; mistaken,dead; doing; mistaken,dead; living; mistaken,dead; living; condemnation",
                actual_answer: "dead; living; mistaken"
            },
            // Mark 12:31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:31, what is the second[BREAK]commandment, which is like the[BREAK]first?",
                potential_answers: "you shall love your neighbor as[BREAK]yourself,do not steal,do not murder,do not commit adultery",
                actual_answer: "you shall love your neighbor as[BREAK]yourself"
            },
            // Mark 12:42
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 12:42, what did one poor[BREAK]widow throw in?",
                potential_answers: "two mites,two denarii,two talents,two shekels",
                actual_answer: "two mites"
            },
            // Mark 13:3
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:3, on what mount was[BREAK]Jesus sitting opposite the temple?",
                potential_answers: "mount sinai,mount zion,the mount of olives,mount carmel",
                actual_answer: "the mount of olives"
            },
            // Mark 13:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:5, “And Jesus, ___ them,[BREAK]began to say: “Take ___ that no one[BREAK]___ you.”",
                potential_answers: "beginning; heed; deceives,answering; killed; deceives,answering; heed; deceives,answering; heed; sorrows",
                actual_answer: "answering; heed; deceives"
            },
            // Mark 13:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:6, “For ___ will come in[BREAK]My ___, saying, ‘I am He,’ and will[BREAK]___ many.”",
                potential_answers: "many; name; deceive,power; name; deceive,many; fall; deceive,many; name; kingdom",
                actual_answer: "many; name; deceive"
            },
            // Mark 13:16
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:16, “And let him who is[BREAK]in the ___ not go back to get his[BREAK]___.”",
                potential_answers: "field; clothes,send; clothes,field; sorrows,earth; deceives",
                actual_answer: "field; clothes"
            },
            // Mark 13:18
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:18, “And ___ that your[BREAK]___ may not be in ___.”",
                potential_answers: "pray; flight; winter,thrown; flight; winter,pray; death; winter,pray; flight; happen",
                actual_answer: "pray; flight; winter"
            }
        ], // end of Mark - level 21
        [ // Mark - level 22
            // Mark 13:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:23, “But take ___; see,[BREAK]I have ___ you all things ___.”",
                potential_answers: "denied; told; beforehand,heed; near; beforehand,heed; told; children,heed; told; beforehand",
                actual_answer: "heed; told; beforehand"
            },
            // Mark 13:29
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:29, “So you also, when[BREAK]you see these things ___, know that[BREAK]it is ___—at the ___!”",
                potential_answers: "answering; near; doors,happening; branch; doors,happening; near; stars,happening; near; doors",
                actual_answer: "happening; near; doors"
            },
            // Mark 13:30
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:30, “___, I say to you,[BREAK]this ___ will by no means ___ away[BREAK]till all these things take place.”",
                potential_answers: "judea; generation; pass,assuredly; midnight; pass,assuredly; generation; wars,assuredly; generation; pass",
                actual_answer: "assuredly; generation; pass"
            },
            // Mark 13:31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:31, “___ and ___ will[BREAK]pass away, but My ___ will by no[BREAK]means pass away.”",
                potential_answers: "peter; earth; words,heaven; field; words,heaven; earth; wars,heaven; earth; words",
                actual_answer: "heaven; earth; words"
            },
            // Mark 13:32
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:32, who alone knows of[BREAK]that day and hour?",
                potential_answers: "only the angels,only the son,only the father,only the prophets",
                actual_answer: "only the father"
            },
            // Mark 13:36
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 13:36, “lest, coming ___,[BREAK]he find you ___.”",
                potential_answers: "shamefully; sleeping,suddenly; evening,sharply; crowing,suddenly; sleeping",
                actual_answer: "suddenly; sleeping"
            },
            // Mark 14:2
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:2, “Not during the ___,[BREAK]lest there be an ___ of the ___.”",
                potential_answers: "hand; uproar; people,feast; think; people,feast; uproar; people,feast; uproar; second",
                actual_answer: "feast; uproar; people"
            },
            // Mark 14:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:5, for how much might[BREAK]the fragrant oil have been sold?",
                potential_answers: "more than three hundred denarii,thirty pieces of silver,two hundred denarii,more than five hundred denarii",
                actual_answer: "more than three hundred denarii"
            },
            // Mark 14:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:6, “Let her ___. Why do[BREAK]you ___ her? She has done a good[BREAK]___ for Me.”",
                potential_answers: "agree; trouble; work,alone; farther; work,alone; trouble; ready,alone; trouble; work",
                actual_answer: "alone; trouble; work"
            },
            // Mark 14:8
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:8, “She has done what[BREAK]she ___. She has come beforehand to[BREAK]___ My body for ___.”",
                potential_answers: "could; anoint; burial,wish; anoint; burial,could; cloth; burial,could; anoint; girl",
                actual_answer: "could; anoint; burial"
            }
        ], // end of Mark - level 22
        [ // Mark - level 23
            // Mark 14:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:13, what would the man[BREAK]be carrying who meets them?",
                potential_answers: "a basket of bread,a jar of oil,a lamb,a pitcher of water",
                actual_answer: "a pitcher of water"
            },
            // Mark 14:17
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:17, “In the ___ He came[BREAK]with the ___.”",
                potential_answers: "warming; twelve,evening; poor,sleeping; death,evening; twelve",
                actual_answer: "evening; twelve"
            },
            // Mark 14:18
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:18, “Assuredly, I say to[BREAK]you, one of you who ___ with Me[BREAK]will ___ Me.”",
                potential_answers: "swords; betray,eats; said,eats; betray,kiss; silent",
                actual_answer: "eats; betray"
            },
            // Mark 14:20
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:20, “It is one of the[BREAK]___, who ___ with Me in the ___.”",
                potential_answers: "cloth; dips; dish,twelve; thanks; dish,twelve; dips; dish,twelve; dips; second",
                actual_answer: "twelve; dips; dish"
            },
            // Mark 14:22
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:22, what did Jesus say[BREAK]the broken bread is?",
                potential_answers: "my blood,the bread of life,my body,manna from heaven",
                actual_answer: "my body"
            },
            // Mark 14:24
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:24, “This is My ___ of[BREAK]the new ___, which is ___ for[BREAK]many.”",
                potential_answers: "blood; covenant; shed,body; covenant; broken,blood; law; shed,wine; covenant; poured",
                actual_answer: "blood; covenant; shed"
            },
            // Mark 14:26
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:26, “And when they had[BREAK]sung a ___, they went out to the[BREAK]Mount of ___.”",
                potential_answers: "away; olives,hymn; olives,hymn; joses,twice; james",
                actual_answer: "hymn; olives"
            },
            // Mark 14:28
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:28, “But after I have[BREAK]been ___, I will go before you to[BREAK]___.”",
                potential_answers: "wasted; galilee,raised; passover,raised; galilee,prayed; shepherd",
                actual_answer: "raised; galilee"
            },
            // Mark 14:29
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:29, “Even if all are[BREAK]made to ___, yet I will not ___.”",
                potential_answers: "stumble; be,blasphemy; be,stumble; am,likewise; woe",
                actual_answer: "stumble; be"
            },
            // Mark 14:30
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:30, before the rooster[BREAK]crows twice, how many times will[BREAK]Peter deny Jesus?",
                potential_answers: "twice,seven times,three times,five times",
                actual_answer: "three times"
            }
        ], // end of Mark - level 23
        [ // Mark - level 24
            // Mark 14:31
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:31, “If I have to ___[BREAK]with You, I will not ___ You! And[BREAK]they all said ___.”",
                potential_answers: "die; deny; likewise,ear; deny; likewise,die; mind; likewise,die; deny; multitude",
                actual_answer: "die; deny; likewise"
            },
            // Mark 14:34
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:34, “My soul is[BREAK]exceedingly ___, even to ___. Stay[BREAK]here and ___.”",
                potential_answers: "spikenard; death; watch,sorrowful; death; watch,sorrowful; good; watch,sorrowful; death; three",
                actual_answer: "sorrowful; death; watch"
            },
            // Mark 14:36
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:36, what did Jesus ask[BREAK]the Father to take away?",
                potential_answers: "this cup,this garden,this crown,this city",
                actual_answer: "this cup"
            },
            // Mark 14:39
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:39, “Again He went ___[BREAK]and ___, and spoke the same ___.”",
                potential_answers: "will; prayed; words,away; prayed; words,away; raised; words,away; prayed; clubs",
                actual_answer: "away; prayed; words"
            },
            // Mark 14:42
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:42, “___, let us be[BREAK]going. See, My ___ is at ___.””",
                potential_answers: "simon; betrayer; hand,rise; distance; hand,rise; betrayer; room,rise; betrayer; hand",
                actual_answer: "rise; betrayer; hand"
            },
            // Mark 14:45
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:45, after saying 'Rabbi[BREAK]Rabbi' what did Judas do?",
                potential_answers: "embraced him,bowed to him,took his hand,kissed him",
                actual_answer: "kissed him"
            },
            // Mark 14:46
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:46, “Then they laid[BREAK]their ___ on Him and ___ Him.”",
                potential_answers: "swords; took,hands; swear,hands; took,pass; night",
                actual_answer: "hands; took"
            },
            // Mark 14:50
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:50, “Then they all ___[BREAK]Him and ___.”",
                potential_answers: "trouble; fled,forsook; naked,trickery; hated,forsook; fled",
                actual_answer: "forsook; fled"
            },
            // Mark 14:52
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:52, “and he left the[BREAK]linen ___ and ___ from them ___.”",
                potential_answers: "cloth; fled; naked,agree; fled; naked,cloth; hated; naked,cloth; fled; heed",
                actual_answer: "cloth; fled; naked"
            },
            // Mark 14:56
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:56, “For many bore false[BREAK]___ against Him, but their ___ did[BREAK]not ___.”",
                potential_answers: "witness; testimonies; agree,priests; testimonies; agree,witness; scribes; agree,witness; testimonies; curse",
                actual_answer: "witness; testimonies; agree"
            }
        ], // end of Mark - level 24
        [ // Mark - level 25
            // Mark 14:57
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:57, “Then some rose up[BREAK]and bore ___ ___ against Him,[BREAK]saying,”",
                potential_answers: "burial; witness,false; witness,false; clothes,porch; priests",
                actual_answer: "false; witness"
            },
            // Mark 14:59
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:59, “But not even then[BREAK]did their ___ ___.”",
                potential_answers: "distance; agree,testimony; betray,testimony; agree,indignant; ready",
                actual_answer: "testimony; agree"
            },
            // Mark 14:63
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:63, “Then the high[BREAK]priest ___ his ___ and said, “What[BREAK]further need do we have of ___?”",
                potential_answers: "night; clothes; witnesses,tore; priests; witnesses,tore; clothes; sinners,tore; clothes; witnesses",
                actual_answer: "tore; clothes; witnesses"
            },
            // Mark 14:65
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:65, what did some begin[BREAK]to do to Jesus?",
                potential_answers: "a. spit on him,b. blindfold him,c. beat him,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // Mark 14:71
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:71, “Then he began to[BREAK]___ and ___, “I do not know this[BREAK]___ of whom you speak!””",
                potential_answers: "curse; swear; man,away; swear; man,curse; city; man,curse; swear; god",
                actual_answer: "curse; swear; man"
            },
            // Mark 14:72
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 14:72, what did Peter do[BREAK]when he thought about Jesus' words?",
                potential_answers: "he fled,he laughed,he prayed,he wept",
                actual_answer: "he wept"
            },
            // Mark 15:3
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:3, “And the chief ___[BREAK]accused Him of many things, but He[BREAK]answered ___.”",
                potential_answers: "disciples; nothing,priests; nothing,priests; morning,clothes; working",
                actual_answer: "priests; nothing"
            },
            // Mark 15:5
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:5, “But Jesus still[BREAK]answered ___, so that Pilate ___.”",
                potential_answers: "releasing; marveled,nothing; crucified,sleeping; scourged,nothing; marveled",
                actual_answer: "nothing; marveled"
            },
            // Mark 15:6
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:6, “Now at the ___ he[BREAK]was accustomed to ___ one ___ to[BREAK]them, whomever they requested.”",
                potential_answers: "feast; releasing; prisoner,left; releasing; prisoner,feast; nothing; prisoner,feast; releasing; centurion",
                actual_answer: "feast; releasing; prisoner"
            },
            // Mark 15:7
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:7, who was chained with[BREAK]his fellow rebels?",
                potential_answers: "bartimaeus,judas iscariot,simon of cyrene,barabbas",
                actual_answer: "barabbas"
            }
        ], // end of Mark - level 25
        [ // Mark - level 26
            // Mark 15:8
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:8, “Then the ___, crying[BREAK]___, began to ask him to do just as[BREAK]he had always ___ for them.”",
                potential_answers: "destroy; aloud; done,multitude; aloud; done,multitude; evil; done,multitude; aloud; sixth",
                actual_answer: "multitude; aloud; done"
            },
            // Mark 15:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:9, “But Pilate answered[BREAK]them, saying, “Do you ___ me to ___[BREAK]to you the ___ of the Jews?””",
                potential_answers: "want; release; king,tomb; release; king,want; opposite; king,want; release; god",
                actual_answer: "want; release; king"
            },
            // Mark 15:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:10, “For he knew that[BREAK]the chief ___ had handed Him over[BREAK]because of ___.”",
                potential_answers: "priests; envy,transgressors; envy,priests; laid,disciples; save",
                actual_answer: "priests; envy"
            },
            // Mark 15:11
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:11, “But the chief[BREAK]priests ___ up the ___, so that he[BREAK]should rather release ___ to them.”",
                potential_answers: "ministered; crowd; barabbas,stirred; aloud; barabbas,stirred; crowd; barabbas,stirred; crowd; sadducees",
                actual_answer: "stirred; crowd; barabbas"
            },
            // Mark 15:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:13, “So they cried out[BREAK]___, “___ Him!””",
                potential_answers: "stone; crucify,again; crucify,again; praetorium,dead; arimathea",
                actual_answer: "again; crucify"
            },
            // Mark 15:17
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:17, “And they clothed[BREAK]Him with ___; and they twisted a[BREAK]crown of ___, put it on His ___,”",
                potential_answers: "land; thorns; head,purple; thorns; head,purple; lots; head,purple; thorns; sixth",
                actual_answer: "purple; thorns; head"
            },
            // Mark 15:18
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:18, “and began to ___[BREAK]Him, “___, King of the ___!””",
                potential_answers: "linen; hail; jews,salute; hail; jews,salute; israel; jews,salute; hail; james",
                actual_answer: "salute; hail; jews"
            },
            // Mark 15:22
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:22, “And they brought[BREAK]Him to the place ___, which is[BREAK]translated, Place of a ___.”",
                potential_answers: "galilee; skull,golgotha; salome,golgotha; skull,scripture; joseph",
                actual_answer: "golgotha; skull"
            },
            // Mark 15:23
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:23, “Then they gave Him[BREAK]___ mingled with ___ to drink, but[BREAK]He did not ___ it.”",
                potential_answers: "right; myrrh; take,wine; myrrh; take,wine; want; take,wine; myrrh; done",
                actual_answer: "wine; myrrh; take"
            },
            // Mark 15:25
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:25, “Now it was the ___[BREAK]___, and they ___ Him.”",
                potential_answers: "temple; hour; crucified,third; stood; crucified,third; hour; crucified,third; hour; granted",
                actual_answer: "third; hour; crucified"
            }
        ], // end of Mark - level 26
        [ // Mark - level 27
            // Mark 15:30
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:30, “___ Yourself, and[BREAK]come down from the ___!””",
                potential_answers: "save; cross,temple; cross,save; rebels,done; clouds",
                actual_answer: "save; cross"
            },
            // Mark 15:35
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:35, “Some of those who[BREAK]___ by, when they heard that, said,[BREAK]“Look, He is calling for ___!””",
                potential_answers: "stood; elijah,crowd; elijah,stood; pilate,again; skull",
                actual_answer: "stood; elijah"
            },
            // Mark 15:37
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:37, “And Jesus cried out[BREAK]with a loud ___, and ___ His ___.”",
                potential_answers: "voice; breathed; last,women; breathed; last,voice; crucified; last,voice; breathed; temple",
                actual_answer: "voice; breathed; last"
            },
            // Mark 15:38
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:38, what was torn in two[BREAK]from top to bottom?",
                potential_answers: "the roof of the temple,the altar,the wall of the city,the veil of the temple",
                actual_answer: "the veil of the temple"
            },
            // Mark 15:39
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:39, what did the[BREAK]centurion declare when He breathed[BREAK]His last?",
                potential_answers: "certainly this was a righteous[BREAK]man,he is calling for elijah,the king of the jews,truly this man was the son of[BREAK]god",
                actual_answer: "truly this man was the son of[BREAK]god"
            },
            // Mark 15:43
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:43, who asked Pilate for[BREAK]the body of Jesus?",
                potential_answers: "joseph of arimathea,nicodemus,simon of cyrene,judas iscariot",
                actual_answer: "joseph of arimathea"
            },
            // Mark 15:45
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 15:45, “So when he found[BREAK]out from the ___, he ___ the ___ to[BREAK]Joseph.”",
                potential_answers: "opposite; granted; body,centurion; granted; body,centurion; followed; body,centurion; granted; hewn",
                actual_answer: "centurion; granted; body"
            },
            // Mark 16:4
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 16:4, “But when they ___[BREAK]up, they saw that the stone had[BREAK]been ___ away—for it was very ___.”",
                potential_answers: "mocked; rolled; large,looked; prayed; large,looked; rolled; form,looked; rolled; large",
                actual_answer: "looked; rolled; large"
            },
            // Mark 16:9
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 16:9, to whom did Jesus[BREAK]appear first?",
                potential_answers: "mary magdalene,peter,salome,the eleven",
                actual_answer: "mary magdalene"
            },
            // Mark 16:10
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 16:10, “She went and ___[BREAK]those who had been with Him, as[BREAK]they ___ and ___.”",
                potential_answers: "hand; mourned; wept,told; baptized; wept,told; mourned; wept,told; mourned; sick",
                actual_answer: "told; mourned; wept"
            }
        ], // end of Mark - level 27
        [ // Mark - level 28
            // Mark 16:11
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 16:11, “And when they heard[BREAK]that He was ___ and had been ___ by[BREAK]her, they did not ___.”",
                potential_answers: "alive; seen; believe,eleven; seen; believe,alive; hand; believe,alive; seen; destroy",
                actual_answer: "alive; seen; believe"
            },
            // Mark 16:13
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 16:13, “And they went and[BREAK]___ it to the ___, but they did not[BREAK]___ them either.”",
                potential_answers: "anoint; rest; believe,told; rest; believe,told; stone; believe,told; rest; centurion",
                actual_answer: "told; rest; believe"
            },
            // Mark 16:19
            {
                question_type: "multiple",
                book_id: 0,
                question: "In Mark 16:19, where did the Lord[BREAK]sit down?",
                potential_answers: "at the left hand of god,on the mount of olives,at the right hand of god,on the throne of david",
                actual_answer: "at the right hand of god"
            }
        ] // end of Mark - level 28
    ], // end of array for Mark
    [ // array for 1 Peter
        null,
        [ // 1 Peter - level 1
            // SDABC on 1 Peter
            {
                question_type: "multiple",
                book_id: 1,
                question: "In the SDABC on 1 Peter, when was[BREAK]the letter likely written?",
                potential_answers: "in the early a.d. 30s,in the early a.d. 60s,in the late a.d. 90s,in the a.d. 40s",
                actual_answer: "in the early a.d. 60s"
            },
            // SDABC on 1 Peter
            {
                question_type: "multiple",
                book_id: 1,
                question: "In the SDABC on 1 Peter, to whom[BREAK]was Peter clearly writing?",
                potential_answers: "jewish christians,roman soldiers,the pharisees,gentiles",
                actual_answer: "gentiles"
            },
            // SDABC on 1 Peter
            {
                question_type: "multiple",
                book_id: 1,
                question: "In the SDABC on 1 Peter, before[BREAK]what was the letter written?",
                potential_answers: "the council of jerusalem,paul's conversion,peter's death,the resurrection",
                actual_answer: "peter's death"
            },
            // SDABC on 1 Peter
            {
                question_type: "multiple",
                book_id: 1,
                question: "In the SDABC on 1 Peter, across[BREAK]what region were the believers[BREAK]scattered?",
                potential_answers: "asia minor,greece,egypt,syria",
                actual_answer: "asia minor"
            },
            // SDABC on 1 Peter
            {
                question_type: "multiple",
                book_id: 1,
                question: "In the SDABC on 1 Peter, who is the[BREAK]central focus of Peter's theology?",
                potential_answers: "jesus christ,moses,john the baptist,paul",
                actual_answer: "jesus christ"
            },
            // SDABC on 1 Peter
            {
                question_type: "multiple",
                book_id: 1,
                question: "In the SDABC on 1 Peter, Christ is[BREAK]identified as the Suffering Servant[BREAK]of whom?",
                potential_answers: "isaiah,daniel,jeremiah,moses",
                actual_answer: "isaiah"
            },
            // SDABC on 1 Peter
            {
                question_type: "multiple",
                book_id: 1,
                question: "In the SDABC on 1 Peter, by whom[BREAK]was the Cornerstone rejected?",
                potential_answers: "roman soldiers,the angels,human builders,the gentiles",
                actual_answer: "human builders"
            },
            // 1 Peter 1:1
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:1, “Peter, an ___ of[BREAK]Jesus Christ, To the ___ of the[BREAK]___...”",
                potential_answers: "bondservant; pilgrims;[BREAK]dispersion,apostle; pilgrims; dispersion,apostle; saints; captivity,apostle; elect; nations",
                actual_answer: "apostle; pilgrims; dispersion"
            },
            // 1 Peter 1:1
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:1, to whom did Peter[BREAK]write?",
                potential_answers: "the pilgrims of the dispersion,the elect lady and her children,the seven churches,the twelve tribes",
                actual_answer: "the pilgrims of the dispersion"
            },
            // 1 Peter 1:1
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:1, which was one of[BREAK]the places Peter named?",
                potential_answers: "cappadocia,macedonia,achaia,phoenicia",
                actual_answer: "cappadocia"
            }
        ], // end of 1 Peter - level 1
        [ // 1 Peter - level 2
            // 1 Peter 1:3
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:3, God has begotten us[BREAK]again to what?",
                potential_answers: "a good conscience,a royal priesthood,a holy nation,a living hope",
                actual_answer: "a living hope"
            },
            // 1 Peter 1:4
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:4, what kind of[BREAK]inheritance does Peter describe?",
                potential_answers: "a. incorruptible,b. undefiled,c. that does not fade away,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // 1 Peter 1:4
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:4, where is our[BREAK]inheritance reserved?",
                potential_answers: "in heaven,in jerusalem,in the temple,in zion",
                actual_answer: "in heaven"
            },
            // 1 Peter 1:7
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:7, your faith is much[BREAK]more precious than what?",
                potential_answers: "fine linen,gold that perishes,precious stones,pearls",
                actual_answer: "gold that perishes"
            },
            // 1 Peter 1:8
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:8, “you rejoice with[BREAK]___ ___ and full of ___”",
                potential_answers: "arm; inexpressible; glory,joy; incorruptible; glory,joy; inexpressible; dead,joy; inexpressible; glory",
                actual_answer: "joy; inexpressible; glory"
            },
            // 1 Peter 1:13
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:13, Peter says to gird[BREAK]up the loins of what?",
                potential_answers: "your heart,your strength,your faith,your mind",
                actual_answer: "your mind"
            },
            // 1 Peter 1:16
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:16, “Be ___, for I am[BREAK]___.”",
                potential_answers: "flesh; holy,holy; perishes,holy; holy,world; see",
                actual_answer: "holy; holy"
            },
            // 1 Peter 1:19
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:19, with what were we[BREAK]redeemed?",
                potential_answers: "the precious blood of christ,silver or gold,the blood of bulls,good works",
                actual_answer: "the precious blood of christ"
            },
            // 1 Peter 1:19
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:19, Christ is as a[BREAK]lamb without blemish and without[BREAK]what?",
                potential_answers: "wrinkle,spot,blame,defect",
                actual_answer: "spot"
            },
            // 1 Peter 1:25
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 1:25, what endures[BREAK]forever?",
                potential_answers: "the word of the lord,the glory of man,the flower of the grass,the strength of kings",
                actual_answer: "the word of the lord"
            }
        ], // end of 1 Peter - level 2
        [ // 1 Peter - level 3
            // 1 Peter 2:2
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:2, what are we to[BREAK]desire as newborn babes?",
                potential_answers: "solid food,the pure milk of the word,the bread of life,the fruit of the vine",
                actual_answer: "the pure milk of the word"
            },
            // 1 Peter 2:3
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:3, “if indeed you have[BREAK]___ that the ___ is ___.”",
                potential_answers: "raised; lord; gracious,tasted; lord; gracious,tasted; christ; gracious,tasted; lord; righteousness",
                actual_answer: "tasted; lord; gracious"
            },
            // 1 Peter 2:5
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:5, as what are[BREAK]believers being built up a[BREAK]spiritual house?",
                potential_answers: "precious stones,hewn stones,living stones,stones of fire",
                actual_answer: "living stones"
            },
            // 1 Peter 2:6
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:6, what does Peter say[BREAK]is laid in Zion?",
                potential_answers: "a stone of stumbling,a rock of offense,a chief cornerstone,a spiritual house",
                actual_answer: "a chief cornerstone"
            },
            // 1 Peter 2:7
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:7, “The ___ which the[BREAK]___ rejected Has become the chief[BREAK]___.”",
                potential_answers: "stone; priests; cornerstone,rock; builders; foundation,stone; builders; cornerstone,stone; builders; capstone",
                actual_answer: "stone; builders; cornerstone"
            },
            // 1 Peter 2:9
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:9, how does Peter[BREAK]describe believers?",
                potential_answers: "a. a chosen generation,b. a royal priesthood,c. a holy nation,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // 1 Peter 2:9
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:9, God called you out[BREAK]of darkness into what?",
                potential_answers: "his eternal glory,his marvelous light,his holy temple,his own special people",
                actual_answer: "his marvelous light"
            },
            // 1 Peter 2:11
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:11, I beg you as what[BREAK]to abstain from fleshly lusts?",
                potential_answers: "sojourners and pilgrims,elders and shepherds,servants and masters,kings and priests",
                actual_answer: "sojourners and pilgrims"
            },
            // 1 Peter 2:12
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:12, “having your ___[BREAK]honorable among the ___, that when[BREAK]they speak against you as ___...”",
                potential_answers: "cornerstone; gentiles; evildoers,conduct; lord’s; evildoers,conduct; gentiles; sojourners,conduct; gentiles; evildoers",
                actual_answer: "conduct; gentiles; evildoers"
            },
            // 1 Peter 2:13
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:13, submit yourselves[BREAK]to what for the Lord's sake?",
                potential_answers: "every ordinance of man,the tradition of the elders,the commandments of men,the doctrines of demons",
                actual_answer: "every ordinance of man"
            }
        ], // end of 1 Peter - level 3
        [ // 1 Peter - level 4
            // 1 Peter 2:14
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:14, “sent by him for[BREAK]the ___ of evildoers and for the[BREAK]___ of those who do ___.”",
                potential_answers: "ordinance; praise; good,punishment; people; good,punishment; praise; gentle,punishment; praise; good",
                actual_answer: "punishment; praise; good"
            },
            // 1 Peter 2:17
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:17, fear God and honor[BREAK]whom?",
                potential_answers: "the priests,the elders,the prophets,the king",
                actual_answer: "the king"
            },
            // 1 Peter 2:21
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:21, “Christ also ___[BREAK]for us, leaving us an ___, that you[BREAK]should follow His ___.”",
                potential_answers: "rejected; example; steps,suffered; example; steps,suffered; conscience; steps,suffered; example; stones",
                actual_answer: "suffered; example; steps"
            },
            // 1 Peter 2:22
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:22, “Who committed no[BREAK]___, Nor was ___ found in His ___.”",
                potential_answers: "sin; deceit; heart,sin; malice; mouth,blame; deceit; mouth,sin; deceit; mouth",
                actual_answer: "sin; deceit; mouth"
            },
            // 1 Peter 2:22
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:22, what was not found[BREAK]in Christ's mouth?",
                potential_answers: "malice,deceit,envy,hypocrisy",
                actual_answer: "deceit"
            },
            // 1 Peter 2:24
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:24, by His what were[BREAK]you healed?",
                potential_answers: "stripes,tears,words,miracles",
                actual_answer: "stripes"
            },
            // 1 Peter 2:25
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 2:25, you have returned[BREAK]to whom?",
                potential_answers: "the shepherd and overseer of[BREAK]your souls,the chief shepherd,the great shepherd of the sheep,the good samaritan",
                actual_answer: "the shepherd and overseer of[BREAK]your souls"
            },
            // 1 Peter 3:1
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:1, by what may[BREAK]husbands be won without a word?",
                potential_answers: "the preaching of the apostles,the prayers of the elders,the conduct of their wives,the miracles of the prophets",
                actual_answer: "the conduct of their wives"
            },
            // 1 Peter 3:2
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:2, “when they ___ your[BREAK]___ conduct accompanied by ___.”",
                potential_answers: "observe; chaste; fear,antitype; chaste; fear,observe; mind; fear,observe; chaste; tongue",
                actual_answer: "observe; chaste; fear"
            },
            // 1 Peter 3:4
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:4, what should be your[BREAK]adornment?",
                potential_answers: "arranging the hair,the hidden person of the heart,wearing gold,putting on fine apparel",
                actual_answer: "the hidden person of the heart"
            }
        ], // end of 1 Peter - level 4
        [ // 1 Peter - level 5
            // 1 Peter 3:4
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:4, what kind of spirit[BREAK]is very precious in the sight of[BREAK]God?",
                potential_answers: "a gentle and quiet spirit,a spirit of fear,a spirit of bondage,a proud and bold spirit",
                actual_answer: "a gentle and quiet spirit"
            },
            // 1 Peter 3:6
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:6, whom did Sarah[BREAK]obey, calling him lord?",
                potential_answers: "isaac,abraham,jacob,lot",
                actual_answer: "abraham"
            },
            // 1 Peter 3:7
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:7, husbands give honor[BREAK]to the wife as to what?",
                potential_answers: "the stronger vessel,a chosen vessel,the weaker vessel,an earthen vessel",
                actual_answer: "the weaker vessel"
            },
            // 1 Peter 3:9
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:9, instead of evil for[BREAK]evil, what should you return?",
                potential_answers: "reviling,vengeance,blessing,wrath",
                actual_answer: "blessing"
            },
            // 1 Peter 3:13
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:13, “And who is he who[BREAK]will ___ you if you become ___ of[BREAK]what is ___?”",
                potential_answers: "afraid; followers; good,harm; followers; good,harm; courteous; good,harm; followers; chaste",
                actual_answer: "harm; followers; good"
            },
            // 1 Peter 3:15
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:15, always be ready to[BREAK]give what to everyone who asks?",
                potential_answers: "a sacrifice,a prophecy,a defense,a rebuke",
                actual_answer: "a defense"
            },
            // 1 Peter 3:18
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:18, how many times did[BREAK]Christ suffer for sins?",
                potential_answers: "twice,seven times,daily,once",
                actual_answer: "once"
            },
            // 1 Peter 3:19
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:19, “by whom also He[BREAK]went and ___ to the ___ in ___,”",
                potential_answers: "preached; spirits; prison,ashamed; spirits; prison,preached; righteousness; prison,preached; spirits; gentle",
                actual_answer: "preached; spirits; prison"
            },
            // 1 Peter 3:20
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:20, how many souls[BREAK]were saved through water?",
                potential_answers: "eight,seven,ten,twelve",
                actual_answer: "eight"
            },
            // 1 Peter 3:22
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 3:22, what has been made[BREAK]subject to Jesus Christ?",
                potential_answers: "a. angels,b. authorities,c. powers,d. all of the above",
                actual_answer: "d. all of the above"
            }
        ], // end of 1 Peter - level 5
        [ // 1 Peter - level 6
            // 1 Peter 4:1
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 4:1, since Christ[BREAK]suffered in the flesh, arm[BREAK]yourselves with what?",
                potential_answers: "the whole armor of god,the breastplate of righteousness,the same mind,the shield of faith",
                actual_answer: "the same mind"
            },
            // 1 Peter 4:8
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 4:8, above all things,[BREAK]have what for one another?",
                potential_answers: "sincere love,brotherly kindness,hospitality,fervent love",
                actual_answer: "fervent love"
            },
            // 1 Peter 4:9
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 4:9, “Be ___ to one[BREAK]another without ___.”",
                potential_answers: "hospitable; grumbling,kind; grumbling,hospitable; complaining,hospitable; envy",
                actual_answer: "hospitable; grumbling"
            },
            // 1 Peter 4:10
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 4:10, as good stewards[BREAK]of what do we minister our gifts?",
                potential_answers: "the mysteries of god,the oracles of god,the manifold grace of god,the gifts of the holy spirit",
                actual_answer: "the manifold grace of god"
            },
            // 1 Peter 4:12
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 4:12, do not think it[BREAK]strange concerning what?",
                potential_answers: "the fiery trial,the day of visitation,the end of all things,the word of the lord",
                actual_answer: "the fiery trial"
            },
            // 1 Peter 4:16
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 4:16, if anyone suffers[BREAK]as a Christian, let him not be[BREAK]what?",
                potential_answers: "ashamed,troubled,proud,silent",
                actual_answer: "ashamed"
            },
            // 1 Peter 4:17
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 4:17, where does[BREAK]judgment begin?",
                potential_answers: "at the gate of the city,at the house of god,in the wilderness,at the throne of caesar",
                actual_answer: "at the house of god"
            },
            // 1 Peter 5:2-3
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 5:2-3, how should elders[BREAK]shepherd the flock?",
                potential_answers: "a. willingly,b. eagerly,c. being examples to the flock,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // 1 Peter 5:4
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 5:4, when the Chief[BREAK]Shepherd appears, what will you[BREAK]receive?",
                potential_answers: "the crown of glory,the crown of life,the crown of righteousness,a crown of thorns",
                actual_answer: "the crown of glory"
            },
            // 1 Peter 5:7
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 5:7, what are you to[BREAK]cast upon Him because He cares for[BREAK]you?",
                potential_answers: "all your wealth,all your care,all your works,all your pride",
                actual_answer: "all your care"
            }
        ], // end of 1 Peter - level 6
        [ // 1 Peter - level 7
            // 1 Peter 5:8
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 5:8, the devil walks[BREAK]about like what?",
                potential_answers: "a coiled serpent,a hungry wolf,a roaring lion,a prowling bear",
                actual_answer: "a roaring lion"
            },
            // 1 Peter 5:11
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 5:11, “To Him be the ___[BREAK]and the ___ ___ and ever. Amen.”",
                potential_answers: "glory; dominion; forever,mighty; dominion; forever,glory; vigilant; forever,glory; dominion; compulsion",
                actual_answer: "glory; dominion; forever"
            },
            // 1 Peter 5:13
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 5:13, whom does Peter[BREAK]call his son?",
                potential_answers: "silvanus,timothy,mark,luke",
                actual_answer: "mark"
            },
            // 1 Peter 5:14
            {
                question_type: "multiple",
                book_id: 1,
                question: "In 1 Peter 5:14, “Greet one another[BREAK]with a ___ of ___. ___ to you all[BREAK]who are in Christ Jesus. Amen.”",
                potential_answers: "elders; love; peace,kiss; elect; peace,kiss; love; peace,kiss; love; lord",
                actual_answer: "kiss; love; peace"
            }
        ] // end of 1 Peter - level 7
    ], // end of array for 1 Peter
    [ // array for 2 Peter
        null,
        [ // 2 Peter - level 1
            // SDABC on 2 Peter
            {
                question_type: "multiple",
                book_id: 2,
                question: "In the SDABC on 2 Peter, about when[BREAK]did Peter die?",
                potential_answers: "about a.d. 30,about a.d. 65,about a.d. 90,about a.d. 50",
                actual_answer: "about a.d. 65"
            },
            // SDABC on 2 Peter
            {
                question_type: "multiple",
                book_id: 2,
                question: "In the SDABC on 2 Peter, when will[BREAK]the Lord come?",
                potential_answers: "within one generation,in the days of nero,before the temple falls,at his appointed time",
                actual_answer: "at his appointed time"
            },
            // SDABC on 2 Peter
            {
                question_type: "multiple",
                book_id: 2,
                question: "In the SDABC on 2 Peter, who is[BREAK]identified as the author of the[BREAK]letter?",
                potential_answers: "the apostle simon peter,john mark,james,paul",
                actual_answer: "the apostle simon peter"
            },
            // SDABC on 2 Peter
            {
                question_type: "multiple",
                book_id: 2,
                question: "In the SDABC on 2 Peter, which[BREAK]verse suggests when the letter was[BREAK]written?",
                potential_answers: "2 peter 3:8,2 peter 2:4,1 peter 1:1,2 peter 1:14",
                actual_answer: "2 peter 1:14"
            },
            // SDABC on 2 Peter
            {
                question_type: "multiple",
                book_id: 2,
                question: "In the SDABC on 2 Peter, during[BREAK]whose persecution did Peter die?",
                potential_answers: "herod's persecution,domitian's persecution,trajan's persecution,nero's persecution",
                actual_answer: "nero's persecution"
            },
            // SDABC on 2 Peter
            {
                question_type: "multiple",
                book_id: 2,
                question: "In the SDABC on 2 Peter, who[BREAK]questioned certain truths?",
                potential_answers: "the roman governors,the twelve apostles,the pharisees,false teachers and scoffers",
                actual_answer: "false teachers and scoffers"
            },
            // SDABC on 2 Peter
            {
                question_type: "multiple",
                book_id: 2,
                question: "In the SDABC on 2 Peter, the[BREAK]promise of Jesus's coming is no[BREAK]what?",
                potential_answers: "secret,dream,riddle,myth",
                actual_answer: "myth"
            },
            // 2 Peter 1:1
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:1, how does Simon[BREAK]Peter describe himself?",
                potential_answers: "a fellow elder and a witness,a bondservant and apostle,a prisoner of christ jesus,a prophet and a teacher",
                actual_answer: "a bondservant and apostle"
            },
            // 2 Peter 1:2
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:2, what does Peter[BREAK]wish to be multiplied to them?",
                potential_answers: "a. grace,b. peace,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // 2 Peter 1:3
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:3, his divine power[BREAK]gives all things that pertain to[BREAK]what?",
                potential_answers: "peace and safety,life and godliness,wealth and honor,joy and gladness",
                actual_answer: "life and godliness"
            }
        ], // end of 2 Peter - level 1
        [ // 2 Peter - level 2
            // 2 Peter 1:4
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:4, through these[BREAK]promises you may be partakers of[BREAK]what?",
                potential_answers: "the heavenly calling,the kingdom of god,the divine nature,the inheritance of the saints",
                actual_answer: "the divine nature"
            },
            // 2 Peter 1:5
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:5, giving all[BREAK]diligence, add to your faith what?",
                potential_answers: "knowledge,love,virtue,godliness",
                actual_answer: "virtue"
            },
            // 2 Peter 1:7
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:7, to brotherly[BREAK]kindness add what?",
                potential_answers: "virtue,love,knowledge,perseverance",
                actual_answer: "love"
            },
            // 2 Peter 1:9
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:9, he who lacks these[BREAK]things is shortsighted even to[BREAK]what?",
                potential_answers: "deafness,sleep,folly,blindness",
                actual_answer: "blindness"
            },
            // 2 Peter 1:10
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:10, be more diligent[BREAK]to make what sure?",
                potential_answers: "your faith and knowledge,your call and election,your virtue and love,your peace and safety",
                actual_answer: "your call and election"
            },
            // 2 Peter 1:11
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:11, what will be[BREAK]supplied to you abundantly?",
                potential_answers: "an entrance,a crown,a robe,an eternal inheritance",
                actual_answer: "an entrance"
            },
            // 2 Peter 1:13
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:13, as long as I am in[BREAK]what, I will stir you up?",
                potential_answers: "this tent,this temple,this house,this city",
                actual_answer: "this tent"
            },
            // 2 Peter 1:14
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:14, who showed Peter[BREAK]that he must soon put off his tent?",
                potential_answers: "an angel of the lord,the holy spirit,our lord jesus christ,the apostle paul",
                actual_answer: "our lord jesus christ"
            },
            // 2 Peter 1:16
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:16, what did they not[BREAK]follow when they made known His[BREAK]power?",
                potential_answers: "old wives' fables,the doctrines of demons,the tradition of the elders,cunningly devised fables",
                actual_answer: "cunningly devised fables"
            },
            // 2 Peter 1:16
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:16, they were what of[BREAK]His majesty?",
                potential_answers: "ministers,eyewitnesses,stewards,messengers",
                actual_answer: "eyewitnesses"
            }
        ], // end of 2 Peter - level 2
        [ // 2 Peter - level 3
            // 2 Peter 1:17
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:17, what did Jesus[BREAK]receive from God the Father?",
                potential_answers: "a. honor,b. glory,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // 2 Peter 1:17
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:17, a voice came to[BREAK]Him from what?",
                potential_answers: "the throne of grace,the excellent glory,the temple of god,the right hand of god",
                actual_answer: "the excellent glory"
            },
            // 2 Peter 1:19
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:19, the prophetic word[BREAK]is a light that shines where?",
                potential_answers: "on a high mountain,in a deserted place,in a dark place,in the temple court",
                actual_answer: "in a dark place"
            },
            // 2 Peter 1:21
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:21, prophecy never[BREAK]came by what?",
                potential_answers: "the power of angels,the will of man,the wisdom of the wise,the gift of tongues",
                actual_answer: "the will of man"
            },
            // 2 Peter 1:21
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 1:21, holy men spoke as[BREAK]they were moved by whom?",
                potential_answers: "the holy spirit,an angel of the lord,the chief priests,the spirit of error",
                actual_answer: "the holy spirit"
            },
            // 2 Peter 2:1
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:1, false teachers will[BREAK]secretly bring in what?",
                potential_answers: "destructive heresies,unclean spirits,cunningly devised fables,doctrines of demons",
                actual_answer: "destructive heresies"
            },
            // 2 Peter 2:4
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:4, God did not spare[BREAK]whom when they sinned?",
                potential_answers: "the angels,the elders,the priests,the kings",
                actual_answer: "the angels"
            },
            // 2 Peter 2:5
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:5, Noah was a preacher[BREAK]of what?",
                potential_answers: "repentance,wisdom,righteousness,peace",
                actual_answer: "righteousness"
            },
            // 2 Peter 2:6
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:6, what two cities did[BREAK]God turn into ashes?",
                potential_answers: "tyre and sidon,jericho and ai,sodom and gomorrah,nineveh and babylon",
                actual_answer: "sodom and gomorrah"
            },
            // 2 Peter 2:7
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:7, which righteous man[BREAK]was oppressed by the filthy conduct[BREAK]of the wicked?",
                potential_answers: "noah,abraham,lot,job",
                actual_answer: "lot"
            }
        ], // end of 2 Peter - level 3
        [ // 2 Peter - level 4
            // 2 Peter 2:12
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:12, false teachers are[BREAK]like what?",
                potential_answers: "ravenous wolves,natural brute beasts,a roaring lion,gentle lambs",
                actual_answer: "natural brute beasts"
            },
            // 2 Peter 2:15
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:15, who loved the[BREAK]wages of unrighteousness?",
                potential_answers: "balaam the son of beor,jonah the son of amittai,elijah the tishbite,samuel the prophet",
                actual_answer: "balaam the son of beor"
            },
            // 2 Peter 2:16
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:16, a dumb donkey[BREAK]spoke with what?",
                potential_answers: "a loud voice,a still small voice,the voice of an angel,a man's voice",
                actual_answer: "a man's voice"
            },
            // 2 Peter 2:17
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:17, to what are these[BREAK]false teachers compared?",
                potential_answers: "a. wells without water,b. clouds carried by a tempest,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // 2 Peter 2:22
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 2:22, a dog returns to[BREAK]what?",
                potential_answers: "her wallowing in the mire,his master's table,his own bone,his own vomit",
                actual_answer: "his own vomit"
            },
            // 2 Peter 3:3
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:3, who will come in[BREAK]the last days walking after their[BREAK]own lusts?",
                potential_answers: "scoffers,false prophets,unclean spirits,deceivers",
                actual_answer: "scoffers"
            },
            // 2 Peter 3:4
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:4, what will the[BREAK]scoffers say?",
                potential_answers: "where is the promise of his[BREAK]coming?,where is the god of justice?,where is your god?,where is the lamb for a burnt[BREAK]offering?",
                actual_answer: "where is the promise of his[BREAK]coming?"
            },
            // 2 Peter 3:5
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:5, by what were the[BREAK]heavens of old?",
                potential_answers: "the breath of his mouth,the works of his hands,the wisdom of the wise,the word of god",
                actual_answer: "the word of god"
            },
            // 2 Peter 3:6
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:6, what perished when[BREAK]it was flooded with water?",
                potential_answers: "the world that then existed,the cities of the plain,the army of pharaoh,the tower of babel",
                actual_answer: "the world that then existed"
            },
            // 2 Peter 3:8
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:8, with the Lord one[BREAK]day is as what?",
                potential_answers: "a hundred years,seven years,a thousand years,forty years",
                actual_answer: "a thousand years"
            }
        ], // end of 2 Peter - level 4
        [ // 2 Peter - level 5
            // 2 Peter 3:9
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:9, the Lord is not[BREAK]slack but is what toward us?",
                potential_answers: "angry,silent,longsuffering,impatient",
                actual_answer: "longsuffering"
            },
            // 2 Peter 3:10
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:10, the day of the[BREAK]Lord will come as what?",
                potential_answers: "a snare,a rushing mighty wind,a thief in the night,a roaring lion",
                actual_answer: "a thief in the night"
            },
            // 2 Peter 3:13
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:13, according to His[BREAK]promise what do we look for?",
                potential_answers: "a. new heavens,b. a new earth,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // 2 Peter 3:13
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:13, what dwells in the[BREAK]new heavens and new earth?",
                potential_answers: "peace,joy,mercy,righteousness",
                actual_answer: "righteousness"
            },
            // 2 Peter 3:15
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:15, which beloved[BREAK]brother wrote according to the[BREAK]wisdom given him?",
                potential_answers: "john,james,paul,jude",
                actual_answer: "paul"
            },
            // 2 Peter 3:18
            {
                question_type: "multiple",
                book_id: 2,
                question: "In 2 Peter 3:18, grow in what two[BREAK]things?",
                potential_answers: "grace and truth,wisdom and stature,grace and knowledge,faith and virtue",
                actual_answer: "grace and knowledge"
            }
        ] // end of 2 Peter - level 5
    ], // end of array for 2 Peter
    [ // array for 1 John
        null,
        [ // 1 John - level 1
            // SDABC on 1 John
            {
                question_type: "multiple",
                book_id: 3,
                question: "In the SDABC on 1 John, what else[BREAK]did the Apostle John author?",
                potential_answers: "the book of acts,the gospel of luke,the letter of james,the fourth gospel",
                actual_answer: "the fourth gospel"
            },
            // SDABC on 1 John
            {
                question_type: "multiple",
                book_id: 3,
                question: "In the SDABC on 1 John, what[BREAK]doctrine did John affirm?",
                potential_answers: "the second coming,the sabbath,baptism,the incarnation",
                actual_answer: "the incarnation"
            },
            // SDABC on 1 John
            {
                question_type: "multiple",
                book_id: 3,
                question: "In the SDABC on 1 John, strictly[BREAK]speaking, what is 1 John?",
                potential_answers: "a gospel,a sermon,anonymous,a poem",
                actual_answer: "anonymous"
            },
            // SDABC on 1 John
            {
                question_type: "multiple",
                book_id: 3,
                question: "In the SDABC on 1 John, what did[BREAK]some seem to have rejected?",
                potential_answers: "the sabbath,baptism,the resurrection of the dead,the real incarnation of the[BREAK]christ",
                actual_answer: "the real incarnation of the[BREAK]christ"
            },
            // SDABC on 1 John
            {
                question_type: "multiple",
                book_id: 3,
                question: "In the SDABC on 1 John, God is the[BREAK]only and exclusive source of what[BREAK]for humans?",
                potential_answers: "light,wealth,wisdom,law",
                actual_answer: "light"
            },
            // SDABC on 1 John
            {
                question_type: "multiple",
                book_id: 3,
                question: "In the SDABC on 1 John, by what is[BREAK]the love of God made known to us?",
                potential_answers: "the cross,the temple,the law,the miracles",
                actual_answer: "the cross"
            },
            // 1 John 1:4
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 1:4, “And these things we[BREAK]___ to you that your ___ may be[BREAK]___.”",
                potential_answers: "seen; joy; full,write; joy; full,write; all; full,write; joy; blood",
                actual_answer: "write; joy; full"
            },
            // 1 John 1:5
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 1:5, what is the message[BREAK]John heard from Him?",
                potential_answers: "god is love,god is spirit,god is one,god is light",
                actual_answer: "god is light"
            },
            // 1 John 1:7
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 1:7, what cleanses us[BREAK]from all sin?",
                potential_answers: "the word of god,the washing of water,the spirit of truth,the blood of jesus christ",
                actual_answer: "the blood of jesus christ"
            },
            // 1 John 1:9
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 1:9, if we confess our[BREAK]sins, He is what?",
                potential_answers: "holy and true,faithful and just,merciful and gracious,slow to anger",
                actual_answer: "faithful and just"
            }
        ], // end of 1 John - level 1
        [ // 1 John - level 2
            // 1 John 2:1
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:1, if anyone sins we[BREAK]have what with the Father?",
                potential_answers: "a mediator,a high priest,a shepherd,an advocate",
                actual_answer: "an advocate"
            },
            // 1 John 2:2
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:2, Jesus is the[BREAK]propitiation for our sins and also[BREAK]for whom?",
                potential_answers: "the house of israel,the whole world,the twelve tribes,the church only",
                actual_answer: "the whole world"
            },
            // 1 John 2:3
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:3, “Now by this we ___[BREAK]that we know Him, if we ___ His[BREAK]___.”",
                potential_answers: "see; keep; commandments,know; fear; commandments,know; keep; commandments,know; keep; statutes",
                actual_answer: "know; keep; commandments"
            },
            // 1 John 2:3
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:3, we know that we know[BREAK]Him if we do what?",
                potential_answers: "love the world,walk in darkness,say we have no sin,keep his commandments",
                actual_answer: "keep his commandments"
            },
            // 1 John 2:6
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:6, “He who says he ___[BREAK]in Him ought himself also to ___[BREAK]just as He ___.”",
                potential_answers: "sins; walk; walked,abides; love; walked,abides; walk; deed,abides; walk; walked",
                actual_answer: "abides; walk; walked"
            },
            // 1 John 2:9
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:9, “He who says he is[BREAK]in the ___, and hates his ___, is[BREAK]in ___ until now.”",
                potential_answers: "word; brother; darkness,light; forever; darkness,light; brother; righteous,light; brother; darkness",
                actual_answer: "light; brother; darkness"
            },
            // 1 John 2:10
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:10, “He who ___ his[BREAK]brother abides in the ___, and[BREAK]there is no cause for ___ in him.”",
                potential_answers: "things; light; stumbling,loves; truth; stumbling,loves; light; stumbling,loves; light; beginning",
                actual_answer: "loves; light; stumbling"
            },
            // 1 John 2:11
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:11, he who hates his[BREAK]brother walks in what?",
                potential_answers: "light,darkness,truth,peace",
                actual_answer: "darkness"
            },
            // 1 John 2:12
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:12, “I write to you,[BREAK]little ___, Because your ___ are[BREAK]forgiven you for His name’s ___.”",
                potential_answers: "brother; sins; sake,children; eyes; sake,children; sins; know,children; sins; sake",
                actual_answer: "children; sins; sake"
            },
            // 1 John 2:16
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:16, what is in the[BREAK]world?",
                potential_answers: "a. the lust of the flesh,b. the lust of the eyes,c. the pride of life,d. all of the above",
                actual_answer: "d. all of the above"
            }
        ], // end of 1 John - level 2
        [ // 1 John - level 3
            // 1 John 2:17
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:17, who abides forever?",
                potential_answers: "he who walks in darkness,he who does the will of god,he who loves the world,he who hates his brother",
                actual_answer: "he who does the will of god"
            },
            // 1 John 2:18
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:18, what time did John[BREAK]say it is?",
                potential_answers: "the first hour,the eleventh hour,the last hour,the hour of prayer",
                actual_answer: "the last hour"
            },
            // 1 John 2:20
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:20, from whom do you[BREAK]have an anointing?",
                potential_answers: "the holy one,the high priest,the prophets,the apostles",
                actual_answer: "the holy one"
            },
            // 1 John 2:22
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:22, who is a liar?",
                potential_answers: "he who confesses the son,he who keeps his word,he who denies that jesus is the[BREAK]christ,he who loves his brother",
                actual_answer: "he who denies that jesus is the[BREAK]christ"
            },
            // 1 John 2:25
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:25, “And this is the[BREAK]___ that He has ___ us—___ life.”",
                potential_answers: "children; promised; eternal,promise; ashamed; eternal,promise; promised; commandment,promise; promised; eternal",
                actual_answer: "promise; promised; eternal"
            },
            // 1 John 2:26
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:26, “These things I[BREAK]have ___ to you concerning those[BREAK]who try to ___ you.”",
                potential_answers: "forever; deceive,written; brother,promise; propitiation,written; deceive",
                actual_answer: "written; deceive"
            },
            // 1 John 2:29
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 2:29, “If you know that[BREAK]He is ___, you know that everyone[BREAK]who practices ___ is ___ of Him.”",
                potential_answers: "antichrists; righteousness; born,righteous; righteousness; born,righteous; acknowledges; born,righteous; righteousness; word",
                actual_answer: "righteous; righteousness; born"
            },
            // 1 John 3:1
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:1, “Behold what ___ of[BREAK]___ the Father has ___ on us”",
                potential_answers: "life; love; bestowed,manner; heart; bestowed,manner; love; ashamed,manner; love; bestowed",
                actual_answer: "manner; love; bestowed"
            },
            // 1 John 3:3
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:3, everyone who has[BREAK]this hope in Him does what?",
                potential_answers: "denies himself,humbles himself,exalts himself,purifies himself",
                actual_answer: "purifies himself"
            },
            // 1 John 3:4
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:4, sin is what?",
                potential_answers: "unbelief,weakness,foolishness,lawlessness",
                actual_answer: "lawlessness"
            }
        ], // end of 1 John - level 3
        [ // 1 John - level 4
            // 1 John 3:5
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:5, “And you know that[BREAK]He was ___ to take away our ___,[BREAK]and in Him there is no ___.”",
                potential_answers: "manifested; sins; sin,revealed; sins; sin,manifested; lives; sin,manifested; sins; lie",
                actual_answer: "manifested; sins; sin"
            },
            // 1 John 3:6
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:6, “Whoever ___ in Him[BREAK]does not sin. Whoever sins has[BREAK]neither ___ Him nor ___ Him.”",
                potential_answers: "abides; seen; known,things; seen; known,abides; heart; known,abides; seen; devil",
                actual_answer: "abides; seen; known"
            },
            // 1 John 3:8
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:8, for what purpose was[BREAK]the Son of God manifested?",
                potential_answers: "that he might judge the earth,that he might build a temple,that he might destroy the works[BREAK]of the devil,that he might be king over[BREAK]israel",
                actual_answer: "that he might destroy the works[BREAK]of the devil"
            },
            // 1 John 3:11
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:11, “For this is the[BREAK]___ that you heard from the ___,[BREAK]that we should ___ one another,”",
                potential_answers: "children; beginning; love,message; anointing; love,message; beginning; love,message; beginning; tongue",
                actual_answer: "message; beginning; love"
            },
            // 1 John 3:12
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:12, who was of the[BREAK]wicked one and murdered his[BREAK]brother?",
                potential_answers: "abel,cain,esau,absalom",
                actual_answer: "cain"
            },
            // 1 John 3:13
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:13, “Do not ___, my[BREAK]___, if the ___ hates you.”",
                potential_answers: "fear; brethren; world,marvel; brethren; world,marvel; children; world,marvel; brethren; devil",
                actual_answer: "marvel; brethren; world"
            },
            // 1 John 3:15
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:15, whoever hates his[BREAK]brother is a what?",
                potential_answers: "thief,stranger,murderer,fool",
                actual_answer: "murderer"
            },
            // 1 John 3:16
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:16, by this we know[BREAK]love because He did what?",
                potential_answers: "gave us the law,fed the multitude,healed the sick,laid down his life for us",
                actual_answer: "laid down his life for us"
            },
            // 1 John 3:18
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:18, let us not love in[BREAK]word or tongue but in what?",
                potential_answers: "deed and in truth,spirit and in truth,prayer and in fasting,wisdom and in power",
                actual_answer: "deed and in truth"
            },
            // 1 John 3:19
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:19, “And by this we[BREAK]know that we are of the ___, and[BREAK]shall ___ our ___ before Him.”",
                potential_answers: "life; assure; hearts,truth; born; hearts,truth; assure; hearts,truth; assure; hates",
                actual_answer: "truth; assure; hearts"
            }
        ], // end of 1 John - level 4
        [ // 1 John - level 5
            // 1 John 3:21
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:21, “Beloved, if our[BREAK]___ does not ___ us, we have ___[BREAK]toward God.”",
                potential_answers: "love; condemn; confidence,heart; brethren; confidence,heart; condemn; confidence,heart; condemn; children",
                actual_answer: "heart; condemn; confidence"
            },
            // 1 John 3:22
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:22, because we keep His[BREAK]commandments we receive what?",
                potential_answers: "the crown of life,whatever we ask,a full reward,great wealth",
                actual_answer: "whatever we ask"
            },
            // 1 John 3:23
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:23, what is His[BREAK]commandment?",
                potential_answers: "a. believe on the name of his son,b. love one another,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // 1 John 3:24
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 3:24, by what do we know[BREAK]that He abides in us?",
                potential_answers: "the spirit whom he has given us,the angels whom he has sent,the church which he has built,the word which he has spoken",
                actual_answer: "the spirit whom he has given us"
            },
            // 1 John 4:1
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:1, do not believe every[BREAK]spirit but do what?",
                potential_answers: "obey the spirits,fear the spirits,test the spirits,love the spirits",
                actual_answer: "test the spirits"
            },
            // 1 John 4:2
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:2, every spirit that[BREAK]confesses what is of God?",
                potential_answers: "that moses wrote the law,that the temple is holy,that the sabbath was made for[BREAK]man,that jesus christ has come in[BREAK]the flesh",
                actual_answer: "that jesus christ has come in[BREAK]the flesh"
            },
            // 1 John 4:4
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:4, he who is in you is[BREAK]greater than he who is in what?",
                potential_answers: "the sea,the world,the city,the heavens",
                actual_answer: "the world"
            },
            // 1 John 4:5
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:5, “They are of the[BREAK]___. Therefore they speak as of the[BREAK]world, and the world ___ them.”",
                potential_answers: "love; hears,world; abides,world; hears,live; knows",
                actual_answer: "world; hears"
            },
            // 1 John 4:8
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:8, he who does not love[BREAK]does not know God for God is what?",
                potential_answers: "wrath,silence,power,love",
                actual_answer: "love"
            },
            // 1 John 4:9
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:9, God's love was[BREAK]manifested in that He did what?",
                potential_answers: "gave the law through moses,sent fire from heaven,raised up prophets,sent his only begotten son",
                actual_answer: "sent his only begotten son"
            }
        ], // end of 1 John - level 5
        [ // 1 John - level 6
            // 1 John 4:10
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:10, God sent His Son to[BREAK]be what for our sins?",
                potential_answers: "the scapegoat,the firstfruits,the propitiation,the judge",
                actual_answer: "the propitiation"
            },
            // 1 John 4:11
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:11, “Beloved, if God so[BREAK]___ us, we also ___ to love one[BREAK]another.”",
                potential_answers: "wicked; ought,loved; liar,loved; ought,deed; error",
                actual_answer: "loved; ought"
            },
            // 1 John 4:12
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:12, if we love one[BREAK]another what has been perfected in[BREAK]us?",
                potential_answers: "his love,his wrath,his law,his peace",
                actual_answer: "his love"
            },
            // 1 John 4:15
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:15, “Whoever ___ that[BREAK]Jesus is the Son of ___, God ___ in[BREAK]him, and he in God.”",
                potential_answers: "confesses; god; abides,confess; god; abides,confesses; beloved; abides,confesses; god; hears",
                actual_answer: "confesses; god; abides"
            },
            // 1 John 4:17
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:17, in the day of[BREAK]judgment we may have what?",
                potential_answers: "terror,boldness,silence,sorrow",
                actual_answer: "boldness"
            },
            // 1 John 4:18
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:18, what casts out[BREAK]fear?",
                potential_answers: "perfect love,perfect peace,great faith,pure religion",
                actual_answer: "perfect love"
            },
            // 1 John 4:19
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:19, “We ___ Him because[BREAK]He ___ loved us.”",
                potential_answers: "love; always,know; first,fear; first,love; first",
                actual_answer: "love; first"
            },
            // 1 John 4:19
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:19, why do we love Him?",
                potential_answers: "because he first loved us,because he gave us the law,because he made the world,because he forgave us",
                actual_answer: "because he first loved us"
            },
            // 1 John 4:20
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:20, if someone says 'I[BREAK]love God' and hates his brother he[BREAK]is a what?",
                potential_answers: "thief,liar,fool,hypocrite",
                actual_answer: "liar"
            },
            // 1 John 4:21
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 4:21, “And this ___ we[BREAK]have from Him: that he who loves[BREAK]God must love his ___ also.”",
                potential_answers: "greater; brother,commandment; propitiation,commandment; brother,deceive; written",
                actual_answer: "commandment; brother"
            }
        ], // end of 1 John - level 6
        [ // 1 John - level 7
            // 1 John 5:1
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:1, whoever believes[BREAK]what is born of God?",
                potential_answers: "that jesus is a prophet,that moses is a prophet,that the temple is holy,that jesus is the christ",
                actual_answer: "that jesus is the christ"
            },
            // 1 John 5:2
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:2, “By this we know[BREAK]that we love the ___ of God, when[BREAK]we ___ God and keep His ___.”",
                potential_answers: "children; love; commandments,continue; love; commandments,children; true; commandments,children; love; believes",
                actual_answer: "children; love; commandments"
            },
            // 1 John 5:3
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:3, this is the love of[BREAK]God that we do what?",
                potential_answers: "give to the poor,fast and pray,build the temple,keep his commandments",
                actual_answer: "keep his commandments"
            },
            // 1 John 5:3
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:3, his commandments are[BREAK]not what?",
                potential_answers: "burdensome,hidden,forgotten,few",
                actual_answer: "burdensome"
            },
            // 1 John 5:4
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:4, what is the victory[BREAK]that has overcome the world?",
                potential_answers: "our works,our faith,our love,our hope",
                actual_answer: "our faith"
            },
            // 1 John 5:5
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:5, “Who is he who ___[BREAK]the world, but he who ___ that[BREAK]Jesus is the Son of ___?”",
                potential_answers: "overcomes; believes; god,commandments; believes; god,overcomes; witness; god,overcomes; believes; him",
                actual_answer: "overcomes; believes; god"
            },
            // 1 John 5:6
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:6, Jesus Christ came by[BREAK]what?",
                potential_answers: "water and the spirit,water and blood,bread and wine,oil and fire",
                actual_answer: "water and blood"
            },
            // 1 John 5:8
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:8, what are the three[BREAK]that bear witness on earth?",
                potential_answers: "a. the spirit,b. the water,c. the blood,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // 1 John 5:11
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:11, God has given us[BREAK]eternal life and this life is in[BREAK]whom?",
                potential_answers: "his law,his son,his word,the church",
                actual_answer: "his son"
            },
            // 1 John 5:12
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:12, he who has the Son[BREAK]has what?",
                potential_answers: "wealth,power,life,peace",
                actual_answer: "life"
            }
        ], // end of 1 John - level 7
        [ // 1 John - level 8
            // 1 John 5:13
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:13, John wrote so you[BREAK]may know you have what?",
                potential_answers: "eternal life,a living hope,a crown of glory,an inheritance incorruptible",
                actual_answer: "eternal life"
            },
            // 1 John 5:14
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:14, if we ask anything[BREAK]according to His will what does He[BREAK]do?",
                potential_answers: "he tests us,he hears us,he judges us,he rebukes us",
                actual_answer: "he hears us"
            },
            // 1 John 5:17
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:17, “All ___ is ___,[BREAK]and there is sin not leading to[BREAK]___.”",
                potential_answers: "witness; sin; death,unrighteousness; lie; death,unrighteousness; sin; death,unrighteousness; sin; born",
                actual_answer: "unrighteousness; sin; death"
            },
            // 1 John 5:19
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:19, “We know that we[BREAK]are of God, and the whole ___ lies[BREAK]under the ___ of the ___ one.”",
                potential_answers: "love; sway; wicked,world; sway; wicked,world; water; wicked,world; sway; walked",
                actual_answer: "world; sway; wicked"
            },
            // 1 John 5:21
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:21, “Little ___, ___[BREAK]yourselves from ___.”",
                potential_answers: "brethren; keep; idols,children; keep; sin,children; keep; idols,children; free; idols",
                actual_answer: "children; keep; idols"
            },
            // 1 John 5:21
            {
                question_type: "multiple",
                book_id: 3,
                question: "In 1 John 5:21, little children[BREAK]keep yourselves from what?",
                potential_answers: "idols,fleshly lusts,the world,false prophets",
                actual_answer: "idols"
            }
        ] // end of 1 John - level 8
    ], // end of array for 1 John
    [ // array for 2 John
        null,
        [ // 2 John - level 1
            // SDABC on 2 John
            {
                question_type: "multiple",
                book_id: 4,
                question: "In the SDABC on 2 John, who wrote[BREAK]this letter?",
                potential_answers: "john mark,john the baptist,peter the apostle,john the apostle",
                actual_answer: "john the apostle"
            },
            // SDABC on 2 John
            {
                question_type: "multiple",
                book_id: 4,
                question: "In the SDABC on 2 John, this letter[BREAK]was likely written after what?",
                potential_answers: "3 john,revelation,the gospel of mark,1 john",
                actual_answer: "1 john"
            },
            // SDABC on 2 John
            {
                question_type: "multiple",
                book_id: 4,
                question: "In the SDABC on 2 John, how does 2[BREAK]John differ from 1 John?",
                potential_answers: "it is much longer,it has a more personal touch,it names no one,it ignores the incarnation",
                actual_answer: "it has a more personal touch"
            },
            // SDABC on 2 John
            {
                question_type: "multiple",
                book_id: 4,
                question: "In the SDABC on 2 John, how does[BREAK]John encourage his church members?",
                potential_answers: "harshly,secretly,reluctantly,lovingly",
                actual_answer: "lovingly"
            },
            // 2 John 1:1
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:1, how does the author[BREAK]describe himself?",
                potential_answers: "the elder,the apostle,the evangelist,the servant",
                actual_answer: "the elder"
            },
            // 2 John 1:1
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:1, to whom is the[BREAK]letter addressed?",
                potential_answers: "the beloved gaius,the seven churches,the pilgrims of the dispersion,the elect lady and her children",
                actual_answer: "the elect lady and her children"
            },
            // 2 John 1:2
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:2, “because of the ___[BREAK]which ___ in us and will be with us[BREAK]___:”",
                potential_answers: "truth; abides; forever,abide; abides; forever,truth; greets; forever,truth; abides; commandment",
                actual_answer: "truth; abides; forever"
            },
            // 2 John 1:3
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:3, what will be with[BREAK]you from God the Father?",
                potential_answers: "a. grace,b. mercy,c. peace,d. all of the above",
                actual_answer: "d. all of the above"
            },
            // 2 John 1:4
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:4, what did the elder[BREAK]rejoice to find some of her[BREAK]children doing?",
                potential_answers: "walking in truth,walking in darkness,walking after the flesh,walking in the way of cain",
                actual_answer: "walking in truth"
            },
            // 2 John 1:5
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:5, we have had from the[BREAK]beginning that we do what?",
                potential_answers: "bear one another's burdens,greet one another,comfort one another,love one another",
                actual_answer: "love one another"
            }
        ], // end of 2 John - level 1
        [ // 2 John - level 2
            // 2 John 1:6
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:6, this is love that we[BREAK]walk according to what?",
                potential_answers: "the tradition of the elders,the course of this world,his commandments,the commandments of men",
                actual_answer: "his commandments"
            },
            // 2 John 1:7
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:7, many deceivers do[BREAK]not confess Jesus Christ as doing[BREAK]what?",
                potential_answers: "ruling over israel,coming in the flesh,dwelling in a temple,teaching in the synagogue",
                actual_answer: "coming in the flesh"
            },
            // 2 John 1:7
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:7, one who does not[BREAK]confess Jesus Christ is a deceiver[BREAK]and what?",
                potential_answers: "an antichrist,a false prophet,a scoffer,a murderer",
                actual_answer: "an antichrist"
            },
            // 2 John 1:8
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:8, look to yourselves[BREAK]that we may receive what?",
                potential_answers: "a full reward,a great reward,the crown of life,an eternal inheritance",
                actual_answer: "a full reward"
            },
            // 2 John 1:9
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:9, he who abides in the[BREAK]doctrine of Christ has whom?",
                potential_answers: "both the father and the son,only the father,only the son,the holy spirit alone",
                actual_answer: "both the father and the son"
            },
            // 2 John 1:10
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:10, what are you not to[BREAK]do for one who does not bring this[BREAK]doctrine?",
                potential_answers: "a. receive him into your house,b. greet him,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // 2 John 1:11
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:11, he who greets him[BREAK]shares in what?",
                potential_answers: "his reward,his suffering,his evil deeds,his inheritance",
                actual_answer: "his evil deeds"
            },
            // 2 John 1:12
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:12, I did not wish to[BREAK]write with what?",
                potential_answers: "paper and ink,pen and ink,tablets of stone,a stylus and wax",
                actual_answer: "paper and ink"
            },
            // 2 John 1:13
            {
                question_type: "multiple",
                book_id: 4,
                question: "In 2 John 1:13, “The ___ of your[BREAK]___ ___ greet you.”",
                potential_answers: "children; elect; brother,friends; elect; sister,children; beloved; sister,children; elect; sister",
                actual_answer: "children; elect; sister"
            }
        ] // end of 2 John - level 2
    ], // end of array for 2 John
    [ // array for 3 John
        null,
        [ // 3 John - level 1
            // SDABC on 3 John
            {
                question_type: "multiple",
                book_id: 5,
                question: "In the SDABC on 3 John, what was[BREAK]Diotrephes attempting to do?",
                potential_answers: "to leave the church,to establish his supremacy,to host the brethren,to write to rome",
                actual_answer: "to establish his supremacy"
            },
            // SDABC on 3 John
            {
                question_type: "multiple",
                book_id: 5,
                question: "In the SDABC on 3 John, the[BREAK]church's problem was not primarily[BREAK]doctrinal but what?",
                potential_answers: "administrative,moral,financial,political",
                actual_answer: "administrative"
            },
            // SDABC on 3 John
            {
                question_type: "multiple",
                book_id: 5,
                question: "In the SDABC on 3 John, what does 3[BREAK]John wrestle with?",
                potential_answers: "a doctrinal dispute,a leadership crisis in a local[BREAK]church,a famine in the land,persecution by rome",
                actual_answer: "a leadership crisis in a local[BREAK]church"
            },
            // SDABC on 3 John
            {
                question_type: "multiple",
                book_id: 5,
                question: "In the SDABC on 3 John, who were on[BREAK]one side of the conflict?",
                potential_answers: "john gaius and demetrius,john diotrephes and gaius,gaius diotrephes and demetrius,john peter and james",
                actual_answer: "john gaius and demetrius"
            },
            // SDABC on 3 John
            {
                question_type: "multiple",
                book_id: 5,
                question: "In the SDABC on 3 John, what[BREAK]distinction is foreign to the New[BREAK]Testament?",
                potential_answers: "jews and gentiles,men and women,slave and free,laity and clergy",
                actual_answer: "laity and clergy"
            },
            // SDABC on 3 John
            {
                question_type: "multiple",
                book_id: 5,
                question: "In the SDABC on 3 John, how should[BREAK]complaints be presented?",
                potential_answers: "carefully and lovingly,publicly and loudly,anonymously,in writing only",
                actual_answer: "carefully and lovingly"
            },
            // 3 John 1:1
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:1, to whom is the[BREAK]letter addressed?",
                potential_answers: "the beloved gaius,the elect lady,diotrephes,demetrius",
                actual_answer: "the beloved gaius"
            },
            // 3 John 1:2
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:2, what did the elder[BREAK]pray that Gaius might do?",
                potential_answers: "a. prosper in all things,b. be in health,c. a and b,d. none of the above",
                actual_answer: "c. a and b"
            },
            // 3 John 1:4
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:4, I have no greater[BREAK]joy than to hear that my children[BREAK]do what?",
                potential_answers: "dwell together in unity,walk in darkness,walk in truth,give to the poor",
                actual_answer: "walk in truth"
            },
            // 3 John 1:5
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:5, “Beloved, you do ___[BREAK]whatever you do for the ___ and for[BREAK]___,”",
                potential_answers: "faithfully; brethren; elders,gladly; brethren; strangers,faithfully; brethren; strangers,faithfully; saints; strangers",
                actual_answer: "faithfully; brethren; strangers"
            }
        ], // end of 3 John - level 1
        [ // 3 John - level 2
            // 3 John 1:5
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:5, how do you do[BREAK]whatever you do for the brethren[BREAK]and strangers?",
                potential_answers: "grudgingly,carelessly,faithfully,reluctantly",
                actual_answer: "faithfully"
            },
            // 3 John 1:7
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:7, for whose sake did[BREAK]they go forth?",
                potential_answers: "the gospel's sake,righteousness' sake,his name's sake,the church's sake",
                actual_answer: "his name's sake"
            },
            // 3 John 1:7
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:7, they took nothing[BREAK]from whom?",
                potential_answers: "the brethren,the strangers,the gentiles,the elders",
                actual_answer: "the gentiles"
            },
            // 3 John 1:8
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:8, we ought to receive[BREAK]such that we may become what?",
                potential_answers: "fellow citizens with the saints,fellow prisoners,fellow workers for the truth,fellow heirs",
                actual_answer: "fellow workers for the truth"
            },
            // 3 John 1:9
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:9, who loves to have[BREAK]the preeminence among them?",
                potential_answers: "demetrius,diotrephes,gaius,alexander",
                actual_answer: "diotrephes"
            },
            // 3 John 1:10
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:10, Diotrephes was[BREAK]prating against us with what?",
                potential_answers: "words of wisdom,flattering words,the words of the law,malicious words",
                actual_answer: "malicious words"
            },
            // 3 John 1:11
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:11, he who does good is[BREAK]of whom?",
                potential_answers: "caesar,the world,god,the devil",
                actual_answer: "god"
            },
            // 3 John 1:12
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:12, who has a good[BREAK]testimony from all?",
                potential_answers: "diotrephes,gaius,demetrius,timothy",
                actual_answer: "demetrius"
            },
            // 3 John 1:13
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:13, I do not wish to[BREAK]write to you with what?",
                potential_answers: "paper and ink,tablets of stone,a stylus and wax,pen and ink",
                actual_answer: "pen and ink"
            },
            // 3 John 1:14
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:14, I hope to do what[BREAK]shortly?",
                potential_answers: "see you,send a messenger,write to you again,go up to jerusalem",
                actual_answer: "see you"
            }
        ], // end of 3 John - level 2
        [ // 3 John - level 3
            // 3 John 1:14
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:14, what greeting does[BREAK]the elder give at the end?",
                potential_answers: "grace to you,peace to you,joy to you,mercy to you",
                actual_answer: "peace to you"
            },
            // 3 John 1:14
            {
                question_type: "multiple",
                book_id: 5,
                question: "In 3 John 1:14, greet whom by name?",
                potential_answers: "the elders,the friends,the saints,the strangers",
                actual_answer: "the friends"
            }
        ] // end of 3 John - level 3
    ] // end of array for 3 John
];

var allQuestionsLoaded = false;

// backup for questions, as the main one will be updated a lot
var allQuestionsBackup = [...allQuestions];

// book and chapter chosen in the form on index.html (both are set in loadQuestions)
var bookID;
var chapterID = "all"; // "all" = whole book, 0 = SDABC introduction, 1 and up = that chapter

var QUESTIONS_PER_LEVEL = 10; // used for building levels when only one chapter is chosen

var questions = [];
var questionNumber = -1;
var questionBrought = false;

var nextQuestionNumber = 0;

var questionType;

var lastQuestion = "";

var referenceHolderQuestion = "";

var incorrectAnswers = []; // used for collecting questions answered incorrectly

var incorrectCount = 0;

var correctAnswers = []; // used for collecting questions answered correctly

var questionGraded = false;

var questionYPosition = 140;
var difference = questionYPosition - 75;

var answer, answerSansCoords, answerExplanation, correctAnswerValue, answerCorrect = false;

var egyptiansMove = false;
var egyptianStepCount = 0;
var egyptiansCurrentPosition = 0;

var multipleChoiceBuiltIn = false;

var clearCharacters = false;

var numberOfQuestions = 0;

var previousLevel = 1;

var move = true;

var checkQuestionLoading = false;
var readyToGenerate = false;

var egyptianBlinkImage = document.createElement('img');
var egyptianBlinkImageLoaded = false;

var egyptianBlinkImageLeft = document.createElement('img');
var egyptianBlinkImageLeftLoaded = false;

var egyptianBlinks = [
    {
        blinkNow: false,
        counter: 0,
        trigger: 7
    },
    {
        blinkNow: false,
        counter: 4,
        trigger: 7
    },
    {
        blinkNow: false,
        counter: 5,
        trigger: 10
    },
    {
        blinkNow: false,
        counter: 0,
        trigger: 10
    },
    {
        blinkNow: false,
        counter: 4,
        trigger: 8
    },
    {
        blinkNow: false,
        counter: 0,
        trigger: 8
    },
    {
        blinkNow: false,
        counter: 7,
        trigger: 14
    },
    {
        blinkNow: false,
        counter: 0,
        trigger: 14
    },
    {
        blinkNow: false,
        counter: 0,
        trigger: 5
    },
    {
        blinkNow: false,
        counter: 3,
        trigger: 5
    },
    {
        blinkNow: false,
        counter: 1,
        trigger: 7
    },
    {
        blinkNow: false,
        counter: 2,
        trigger: 8
    },
    {
        blinkNow: false,
        counter: 3,
        trigger: 9
    }
];

var israeliteBlinks = [
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 6,
        trigger: 7
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 0,
        trigger: 9 
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 0,
        trigger: 5
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 0,
        trigger: 12
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 0,
        trigger: 10
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 0,
        trigger: 5
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 0,
        trigger: 8
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 7,
        trigger: 12
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 5,
        trigger: 10
    },
    {
        image: document.createElement('img'),
        loaded: false,
        blinkNow: false,
        counter: 3,
        trigger: 9
    }
];

var israelites = [
    {
        x: 320 - 610 + 260 - 20 - 30,
        y: 220,
        startingY: 220,
        increment: true, 
        name: 'israelite1',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 285 - 610 + 260 - 20 - 30,
        y: 360,
        startingY: 360,
        increment: false, 
        name: 'israelite2',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 250 - 610 + 260 - 20 - 30,
        y: 290,
        startingY: 290,
        increment: Math.floor(Math.random()) >= 1 ? true : false, 
        name: 'israelite3',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 215 - 610 + 260 - 20 - 30,
        y: 220,
        startingY: 220,
        increment: true, 
        name: 'israelite4',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 180 - 610 + 260 - 20 - 30,
        y: 360,
        startingY: 360,
        increment: false, 
        name: 'israelite5',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 145 - 610 + 260 - 20 - 30,
        y: 290,
        startingY: 290,
        increment: Math.floor(Math.random()) >= 1 ? true : false, 
        name: 'israelite6',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 110 - 610 + 260 - 20 - 40,
        y: 220,
        startingY: 220,
        increment: true, 
        name: 'israelite7',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 75 - 610 + 260 - 20 - 50,
        y: 360,
        startingY: 360,
        increment: false, 
        name: 'israelite8',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 40 - 610 + 260 - 20 - 80,
        y: 290,
        startingY: 290,
        increment: Math.floor(Math.random()) >= 1 ? true : false, 
        name: 'israelite9',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    },{
        x: 5 - 610 + 260 - 20 - 110,
        y: 220,
        startingY: 220,
        increment: true, 
        name: 'israelite10',
        distanceFromCrab: undefined,
        images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
        imageId: Math.round(Math.random())
    }
];

var egyptians = [{
x:-650 - 15,
y:220,
startingY: 220,
increment:true,
name: 'egyptian1',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-685 - 15,
y:360,
startingY: 360,
increment:false,
name: 'egyptian2',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-720 - 15,
y:290,
startingY: 290,
increment:false,
name: 'egyptian3',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-755 - 15,
y:220,
startingY: 220,
increment:true,
name: 'egyptian4',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-790 - 15,
y:360,
startingY: 360,
increment:false,
name: 'egyptian5',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-825 - 15,
y:290,
startingY: 290,
increment:false,
name: 'egyptian6',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-860 - 15,
y:220,
startingY: 220,
increment:true,
name: 'egyptian7',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-895 - 15,
y:360,
startingY: 360,
increment:false,
name: 'egyptian8',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-930 - 15,
y:290,
startingY: 290,
increment:false,
name: 'egyptian9',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-965 - 15,
y:220,
startingY: 220,
increment:true,
name: 'egyptian10',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-1000 - 15,
y:360,
startingY: 360,
increment:false,
name: 'egyptian11',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-1035 - 15,
y:290,
startingY: 290,
increment:false,
name: 'egyptian12',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}
,
{
x:-1070 - 15,
y:220,
startingY: 220,
increment:true,
name: 'egyptian13',
distanceFromCrab: undefined,
positionSettled: true,
images: [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')],
imageId: Math.round(Math.random())
}];

var demoEgyptian1Position = 20 + 270,
    demoEgyptian2Position = 70 + 270,
    demoEgyptian3Position = 120 + 270,
    demoEgyptian4Position = 170 + 270;

    // var demoCrab1Position = 20,
    // demoCrab2Position = 80,
    // demoCrab3Position = 140,
    // demoCrab4Position = 200;

var demoEgyptianImages = [document.createElement('img'), document.createElement('img'),document.createElement('img'),document.createElement('img')];
var demoEgyptianFrameId = 0;
var demoEgyptianImage1Loaded = demoEgyptianImage2Loaded = demoEgyptianImage3Loaded = demoEgyptianImage4Loaded = false;

var israelitesReboot = [];
var egyptiansReboot = [];

var rebootsLoaded = false;

var caughtIsraelites = []; // this is their prison cell

var israeliteReleased = false;

var numberOfQuestionsBeforeRelease = 5;

const NUMBER_OF_QUESTIONS_BEFORE_RELEASE = 5;

var egyptiansFrontAndBackDistance = Math.abs(egyptians[egyptians.length - 1].x - egyptians[0].x) + 35; // used for calculating running values

var annoyingPowerupPosition = [], // WORK WITH THESE VARIABLES
    annoyingPowerupPositionNumber = 0,
    annoyingPowerupPositionCleaned = false;

var flyPosition1Increment = false,
    flyPosition2Increment = true,
    flyPosition3Increment = false,
    flyPosition4Increment = true;

var allIsraeliteImagesLoaded = false;
var allEgyptianImagesLoaded = false;

const FINAL_HEIGHT = 35;

var errorMessage = "";

var questionsStarted = false;

var originalIsraelitePositions = israelites;
var originalEgyptianPositions = egyptians;

var timeout;

var loading = true;

var round = 1;

var lastValue = -1; // used for bug fix

var gameOverScriptRun = false;

var matchString = "",
    matchAnswerArray = [];

var matchPositions = []; // should be a max of 6 positions

var numberString = "";
var numberPositions = []; // most likely will be needed

var choicePositions = [
    [160, 100 + difference, null, false],
    [160, 180 + difference, null, false],
    [160, 260 + difference, null, false],
    [160, 340 + difference, null, false],
    [600, 100 + difference, null, false],
    [600, 180 + difference, null, false],
    [600, 260 + difference, null, false],
    [600, 340 + difference, null, false]
];
var choicePositionNumber = 0;
var choicePositionCursorNumber = 4;
var startingCursorNumber = 4;

var selectedPositions = [];

var positionNumbers = [4];

var optionNumber = 1;

var testRun = true;

var autoPilot = true;

var powerupsNecessary = false;
var powerups = ['darkness', 'cloudPillar', 'firePillar', 'frogs', 'flies'];
var powerupSpriteId = 0; // starts at the beginning
var powerupSprites = [
    {
        name: "darkness",
        thumbnail: document.createElement('img'),
        actual_image: document.createElement('img'),
        imageCount: 0,
        imagesLoaded: false
    },
    {
        name: "cloudPillar",
        thumbnail: document.createElement('img'),
        actual_images: [document.createElement('img'), document.createElement('img')],
        imageCount: 0,
        imageId: 0,
        imagesLoaded: false
    }, 
    {
        name: 'firePillar',
        thumbnail: document.createElement('img'),
        actual_images: [document.createElement('img'), document.createElement('img')], // plural form, just sayin'
        imageCount: 0,
        imageId: 0, // starts on 0; this is a variant
        imagesLoaded: false
    }, 
    {
        name: 'frogs',
        thumbnail: document.createElement('img'),
        actual_image: document.createElement('img'),
        imageCount: 0,
        imagesLoaded: false
    }, 
    {
        name: 'flies',
        thumbnail: document.createElement('img'),
        actual_images: [document.createElement('img'), document.createElement('img')],
        imageCount: 0,
        imageId: 0,
        imagesLoaded: false
    }
];
var powerupNumber = 0;
var powerupName;
var powerupBeingUsed = false;
var powerupJustUsed = false;
var powerupIncremented = false;
var previousPowerup;
var lastPowerupSet;
var shuffleCount = 0;
var powerupImagesLoaded = false;

var showPowerup = true;

var frontEgyptianX; // used for a special reason

var powerupX = 800;
var powerupY = 300;
var powerupIncrement = false;

var powerupFired = false;

var powerupRun = false;

var powerupDuration = timerEnd; // will be updated as levels move on

var showNextPowerup = false;

var missedOpportunity = false;

var remainder = 0;

var usedPowerups = [];

var testCounter = 0;

var showPosition = false;
var measureNow = false;

var crabCount = 0;

var allPositionsSettled = true;

var finishLevelQuestionType = null;
var lastQuestionTypeUsed;

var livesDisplayManipulateNumber = 0;

var correctAnswerCount = 0; // starts as 0, but goes up as the game goes on

var bonusLevel = false,
    bonusLevelAnnounced = false;

var cursor = true;

var index = 0;
var validButtons = [65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,32];

var middle = 0;

var arcadeMode = false;

var alphabet = ['_', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '-'];
var alphabetId = -1; // always starts there

var screenBlacked = false;

var mobileVersion = false;
var screenTapped = false;

var offsetX, offsetY; // nothing for now

var mouseMoved = false;

var   A_BUTTON_POSITION = 170; // A if multiple choice; TRUE if true/false
var   B_BUTTON_POSITION = 290; // will be changing here and there
var   C_BUTTON_POSITION = 410;
var   D_BUTTON_POSITION = 530; // D if multiple choice; TRUE if true/false

const DELETE_BUTTON_POSITION = A_BUTTON_POSITION;
const SELECT_BUTTON_POSITION = D_BUTTON_POSITION;

var aButtonScaledPosition, bButtonScaledPosition, cButtonScaledPosition, dButtonScaledPosition, pauseButtonScaledPosition, upArrowScaledPosition, downArrowScaledPosition;
var scaledYLowerPosition, scaledYHigherPosition, pauseResumeYLowerPosition, pauseResumeYHigherPosition, upArrowYLowerPosition, upArrowYHigherPosition, downArrowYLowerPosition, downArrowYHigherPosition; // will be the ranges for the button positions; value depends on size of screen and whether or not the user is on full-screen or not

var mobileKeyboardButtons = [{button: 'q', xPosition: 78, yPosition: 383, width: 50, height: 50},{button: 'w', xPosition: 148, yPosition: 383, width: 50, height: 50},{button: 'e', xPosition: 218, yPosition: 383, width: 50, height: 50},{button: 'r', xPosition: 288, yPosition: 383, width: 50, height: 50},{button: 't', xPosition: 358, yPosition: 383, width: 50, height: 50},{button: 'y', xPosition: 428, yPosition: 383, width: 50, height: 50},{button: 'u', xPosition: 498, yPosition: 383, width: 50, height: 50},{button: 'i', xPosition: 568, yPosition: 383, width: 50, height: 50},{button: 'o', xPosition: 638, yPosition: 383, width: 50, height: 50},{button: 'p', xPosition: 708, yPosition: 383, width: 50, height: 50},{button: 'a', xPosition: 108, yPosition: 443, width: 50, height: 50},{button: 's', xPosition: 178, yPosition: 443, width: 50, height: 50},{button: 'd', xPosition: 248, yPosition: 443, width: 50, height: 50},{button: 'f', xPosition: 318, yPosition: 443, width: 50, height: 50},{button: 'g', xPosition: 388, yPosition: 443, width: 50, height: 50},{button: 'h', xPosition: 458, yPosition: 443, width: 50, height: 50},{button: 'j', xPosition: 528, yPosition: 443, width: 50, height: 50},{button: 'k', xPosition: 598, yPosition: 443, width: 50, height: 50},{button: 'l', xPosition: 668, yPosition: 443, width: 50, height: 50},{button: 'ENTER', xPosition: 738, yPosition: 443, width: 50, height: 50},{button: 'z', xPosition: 138, yPosition: 503, width: 50, height: 50},{button: 'x', xPosition: 208, yPosition: 503, width: 50, height: 50},{button: 'c', xPosition: 278, yPosition: 503, width: 50, height: 50},{button: 'v', xPosition: 348, yPosition: 503, width: 50, height: 50},{button: 'b', xPosition: 418, yPosition: 503, width: 50, height: 50},{button: 'n', xPosition: 488, yPosition: 503, width: 50, height: 50},{button: 'm', xPosition: 558, yPosition: 503, width: 50, height: 50},{button: '-', xPosition: 628, yPosition: 503, width: 50, height: 50},{button: 'SPACE', xPosition: 278, yPosition: 563, width: 250, height: 50},{button: 'BACKSPACE', xPosition: 688, yPosition: 563, width: 100, height: 50}];
var lastKey;
var buttonHoldCount = 0;
// NOTE: Variable for y position (currently set at 520) will be replaced by a constant if and only if the other question panels don't engulf the buttons

var runTime = 0;

var isTouching = false;
var eventInfo; // used to hold event information

var scaledHeight, scaledWidth;

var readyFinished = false;
var livesManipulated = false;
var readyCounter = 0;

var sendingResults = false;

var progressFinalWidth = 400,
    frequency = 0,
    numberOfCases = 150;

var removeBreak = false;

var justDied;

var backgroundScoreLoaded = false;
var startupThemePlayed = false;

var run = 0;
var momentOfSilence = false;

var gameOverMusic;

var backgroundScoreBuffer = null,
    backgroundScoreHalf1Buffer = null,
    backgroundScoreHalf2Buffer = null,
    startupThemeBuffer = null,
    justDiedBuffer = null,
    gameOverMusicBuffer = null,
    catchShellBuffer = null,
    answerCorrectBuffer = null,
    answerIncorrectBuffer = null,
    powerupArriveBuffer = null,
    darknessBuffer = null,
    cloudPillarBuffer = null,
    firePillarBuffer = null,
    frogsJumpingBuffer = null,
    fliesBuzzingBuffer = null,
    bonusShellCaughtBuffer = null,
    bonusLevelBuffer = null,
    justWonBuffer = null,
    newLevelReachedBuffer = null,
    newLifeGainedBuffer = null,
	israeliteCaughtBuffer = null,
	israeliteRestoredBuffer = null,
	allIsraelitesRestoredBuffer = null;


var backgroundScoreSource, startupThemeSource, justDiedSource, gameOverMusicSource, catchShellSource, powerupArriveSource, darknessSource, cloudPillarSource, firePillarSource, frogsJumpingSource, fliesBuzzingSource,bonusShellCaughtSource,bonusLevelSource;
var israeliteCaughtSource, israeliteRestoredSource, allIsraelitesRestoredSource;

var allIsraelitesRestored = false;

var catchShellFXPausedStart = false;

var newLevelReachedPlayed = false;

var newLifeGained = false;

var context;

var backgroundResetCauseOfDeath = false;
var powerupArriveCalled = false;
var powerupArriveInterrupted = false; 

var volumeController;

var loopedPowerupSoundPlayed = false;

var bonusShellCaughtSoundPlayed = false;

var bonusLevelReachedPlayed = false;

var bonusLevelBackgroundEstablished = false;

var backgroundScoreEstablished = false;

var readyShow = false;

var ignoreAnswerBreak = false;
var removeTripleSpace = false;
var questionFiltered;

var newLevelMute = false;

var perishableItems;

var removeQuadrupleSpace = false;

var decisionMade = false;

var muteDuringQuestions = false;
var muteMusicCheckbox;

var url;

var timesPlayed = 0;

var buttonFlashBlue = false;
var playButton;

var allBlinksLoaded = false;

var googlePixelDevice = false;

var incorrectAnswersDataCollector = [];

var deviceTypeChecked = false;

var speedRate;


// ANIMATION REGULATION CODE HERE; SHOULD REGULATE UPDATE SPEED
var frames_per_second = 62;

var interval = Math.floor(1000 / frames_per_second);
var startTime = performance.now();
var previousTime = startTime;

var currentTime = 0;
var deltaTime = 0;