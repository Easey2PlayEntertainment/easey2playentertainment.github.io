async function loadQuestions() { // loads all questions; prevents delay
    // Grab book ID to load questions
    bookID = +new URLSearchParams(window.location.search).get('book');

    // Grab chapter ID to narrow the questions down to one chapter (whole book if there is none)
    chapterID = readChapterID(new URLSearchParams(window.location.search).get('chapter'));

    // load a fresh copy of the levels for the chosen book and chapter
    allQuestions = buildQuestionLevels();

    // If no correctAnswers or incorrectAnswers field in localStorage, create it
    if(localStorage.getItem("correctAnswers") === null || localStorage.getItem("incorrectAnswers") === null) {
        localStorage.setItem("correctAnswers", JSON.stringify([]));
        localStorage.setItem("incorrectAnswers", JSON.stringify([]));
    }

    // find count of answered questions, both correct and incorrect
    correctAnswers = JSON.parse(localStorage.getItem("correctAnswers"));
    incorrectAnswers = JSON.parse(localStorage.getItem("incorrectAnswers"));

    // Drop any empty entries that older versions of the bonus shell may have saved
    correctAnswers = correctAnswers.filter(function(answer) { return answer !== null; });

    // Only bring back incorrect answers from the chosen book and chapter, as these are asked again in the
    // bonus level (the others stay safe in localStorage; see saveProgress)
    incorrectAnswers = incorrectAnswers.filter(isInSelection);

    shrinkSet();

    shuffleQuestions();
    allQuestionsLoaded = true;
}

// Finds which chapter a question is from by using the reference in its text (e.g. "In Mark 3:14, ..." is chapter 3).
// Questions without a reference are the SDABC introduction questions, which count as chapter 0.
// NOTE: new questions must include their reference in the text, or else they will be treated as introduction questions
function getQuestionChapter(questionObject) {
    var reference = questionObject.question.match(/(\d+):\d+/);
    return reference === null ? 0 : +reference[1];
}

// Turns the chapter from the URL into a chapterID. Goes with the whole book if the chapter is missing
// (e.g. older links that only have a book) or if the book does not have that chapter
function readChapterID(chapterValue) {
    if(chapterValue === null || !/^\d+$/.test(chapterValue)) return "all";

    var chapterFound = allQuestionsBackup[bookID].flat().some(function(item) { // flat() puts every level into one list
        return item !== null && getQuestionChapter(item) === +chapterValue;
    });

    return chapterFound ? +chapterValue : "all";
}

// Builds a fresh set of levels for the chosen book and chapter, without changing the backup
function buildQuestionLevels() {
    // whole book: copy each level (copying only the outer array would share the levels with the backup)
    if(chapterID === "all") {
        return allQuestionsBackup[bookID].map(function(level) { return level === null ? null : [...level]; }); // keeps the null filler at index 0
    }

    // one chapter: gather its questions, and then split them into new levels
    var chapterQuestions = allQuestionsBackup[bookID].flat().filter(function(item) {
        return item !== null && getQuestionChapter(item) === chapterID;
    });

    var levels = [null]; // null filler at index 0, just like the main array
    for(var i=0;i<chapterQuestions.length;i+=QUESTIONS_PER_LEVEL) {
        levels.push(chapterQuestions.slice(i, i + QUESTIONS_PER_LEVEL));
    }

    return levels;
}

// Checks if a saved answer belongs to the book and chapter being played
function isInSelection(savedAnswer) {
    if(savedAnswer === null) return false;
    if(chapterID !== "all" && getQuestionChapter(savedAnswer) !== chapterID) return false;

    // compares the question itself (same way as shrinkSet), so progress saved without a book_id works too
    return allQuestionsBackup[bookID].flat().some(function(item) {
        return item !== null && item.question === savedAnswer.question && item.potential_answers === savedAnswer.potential_answers;
    });
}

// Saves correctAnswers and incorrectAnswers into localStorage
function saveProgress() {
    // incorrectAnswers only has the chosen book and chapter, so keep what was already saved for the others
    var otherIncorrectAnswers = JSON.parse(localStorage.getItem("incorrectAnswers")).filter(function(answer) {
        return answer !== null && !isInSelection(answer);
    });

    localStorage.setItem("incorrectAnswers", JSON.stringify(otherIncorrectAnswers.concat(incorrectAnswers)));
    localStorage.setItem("correctAnswers", JSON.stringify(correctAnswers)); // always has every book and chapter
}

function shrinkSet() {
    // If no correct or incorrect answers, return. Otherwise, move on
    if(correctAnswers.length === 0 && incorrectAnswers.length === 0) return;

    // Sift through the answers and remove ones from the list that match
    for(var i=0;i<correctAnswers.length;i++) { // for looking at each correct answer
        for(var j=1;j<allQuestions.length;j++) {// for looking at each level (starts at 1 due to null filler)  
            var questionIndex = 0; // index for each question
            while(questionIndex < allQuestions[j].length) { // looking at each question in list
                if(allQuestions[j][questionIndex].question === correctAnswers[i].question && allQuestions[j][questionIndex].potential_answers === correctAnswers[i].potential_answers) { // If question answered correctly and it is the question currently in question
                    //console.warn("Removing", allQuestions[j][questionIndex].question, "from allQuestions[" + j + "][" + questionIndex + "]\nlength:", allQuestions[j].length);
                    allQuestions[j].splice(questionIndex, 1); // remove question from list
                    //console.warn("Success\nlength:", allQuestions[j].length);
                    continue;
                }
                // Otherwise, move forward
                questionIndex++;
            }

            // If the question set is empty, then remove it
            if(allQuestions[j].length === 0) allQuestions.splice(j--,1);
        }
    }

    // If no questions are remaining in list, then reload the questions
    if(allQuestions.length === 1) {
        // Clear only the correct answers from the book and chapter just covered (keeps every other book's and chapter's answers)
        correctAnswers = correctAnswers.filter(function(answer) { return !isInSelection(answer); });

        // Clear only the incorrect answers from the book and chapter just covered (same rule as above)
        incorrectAnswers = incorrectAnswers.filter(function(answer) { return !isInSelection(answer); });

        // reset localStorage
        saveProgress();

        // reload questions
        loadQuestions();
    }
}

function updateQuestionsInBackground() {
    shuffleQuestions(); // continue shuffling questions each time round ends
}

function shuffleQuestions() {
    for(var i=1;i<allQuestions.length;i++) {
        allQuestions[i] = shuffle(allQuestions[i]); // all questions are shuffled randomly in each level
    }
}

async function bringLevelQuestions() {
    if(!start && !loading) {
        loading = true;
        questionNumber = -1; // just to make sure that is is -1 all the time when the game starts
    }
    if(questions.length > 0) {
        return;
    }

    questions = allQuestions[level]; // just grab the questions for that level

    if(questions === undefined && incorrectAnswers.length === 0) {
        noMoreQuestions = true;
        previousLevel = level;
        questions = []; // made empty as so to prevent bugs
        return;
    } else if(questions === undefined && incorrectAnswers.length > 0) {
        questions = incorrectAnswers.toReversed();
        incorrectAnswers = [];
        if(bonusLevel && bonusLevelAnnounced) {
            previousLevel = level;
        } else {
            bonusLevel = true;
        }
    } // else, just move on

    questionNumber += !checkQuestionLoading ? 1 : 0;

    if(newLevelStarted && questionNumber === 1 && !noMoreQuestions) {
        questionNumber = 0;
        shellOutputTimeLimit -= 0.1; // just to lower it little by little
        if(shells.length === shellMax && shellMax !== 15) {
            shellMax += 4; // let's add more
        }
    } // otherwise, there are no more questions, so we just move on

    if(noMoreQuestions) {
        checkIfEnd(); // makes sure that the game is truly over
        return;
    }

    if(countdownNumber < 600 && level === 1 && questionNumber === 1 && questionNumber !== 0) {
        questionNumber -= 1; // decreases the question number
    }

    if(questionNumber < 0 && !questionsStarted || questionNumber > 0 && !questionsStarted) {
        questionNumber = 0;
    }

    numberOfQuestions = questions.length;

    checkQuestionLoading = true;

    readyToGenerate = true;
}

function generateAnswers() {
    if(readyToGenerate) {
        start = true; // supposed to fix glitch of not starting up
        answer = "";
        checkQuestionLoading = false; // end the silly loop
        if(noMoreQuestions) {
            return;
        }
        if(questions.length === 0 && loading) {
            questionNumber = -1; // let's reset
            bringLevelQuestions();
            generateAnswers();
            return;
        }
        if(A_choice !== undefined || B_choice !== undefined || C_choice !== undefined || D_choice !== undefined) {
            A_choice = B_choice = C_choice = D_choice = undefined;
        }
            var potentialAnswers;
            var answers = [];
            var randomNumber = Math.floor(Math.random() * 10 / 2);

            if(questionNumber > nextQuestionNumber) {
                questionNumber = nextQuestionNumber;
            }

            if(lastQuestion.indexOf('hid him in a basket') !== -1 && questionNumber === 0) {
                questionNumber = 1; // forces question number to the second item
            } 

            if(questionNumber < 0 && !questionsStarted || questionNumber > 0 && !questionsStarted) {
                questionNumber = 0; // forces the computer to start at 0
                questionsStarted = true;
            }

            if(bonusShellCaught) {
                questionNumber = incorrectAnswers.length - 1;
            }

            questionType = bonusShellCaught ? incorrectAnswers[questionNumber].question_type : questions[questionNumber].question_type;

            if(bonusShellCaught) {
                questionFiltered = filterQuestion(incorrectAnswers);
            } else {
                questionFiltered = filterQuestion(questions);
            }

            if(questionType === "match" || questionType === "number") {
                A_BUTTON_POSITION = 290;
                B_BUTTON_POSITION = 170;
            } else if(questionType === "TF") {
                if(A_BUTTON_POSITION !== 170) { // only if this is not the case
                    A_BUTTON_POSITION = 170;
                }
                B_BUTTON_POSITION = D_BUTTON_POSITION;
            } else if(B_BUTTON_POSITION !== 290){
                if(A_BUTTON_POSITION !== 170) {
                    A_BUTTON_POSITION = 170;
                }
                B_BUTTON_POSITION = 290;
            }

            if(questionType === "multiple" || questionType === "TF") {
                if(questionType === "multiple") {
                    if(level === 1 && round === 1 || level !== 1) {
                        potentialAnswers = bonusShellCaught ? incorrectAnswers[questionNumber].potential_answers : questions[questionNumber].potential_answers;
                        answer = bonusShellCaught ? incorrectAnswers[questionNumber].actual_answer : questions[questionNumber].actual_answer;
                        if(bonusShellCaught) {
                            removeBreak = incorrectAnswers[questionNumber].actual_answer_sans_coord !== undefined ? true : false; 
                        } else {
                            removeBreak = questions[questionNumber].actual_answer_sans_coord !== undefined ? true : false;
                        }
                    }
                } else if(questionType === "TF") {
                    if(bonusShellCaught) {
                        answer = incorrectAnswers[questionNumber].actual_answer === "1" ? "true" : "false"; // there are no potential answer
                        answerExplanation = incorrectAnswers[questionNumber].actual_answer_explanation !== null ? incorrectAnswers[questionNumber].actual_answer_explanation : undefined;
                    } else {
                        answer = questions[questionNumber].actual_answer === "1" ? "true" : "false"; // there are no potential answers
                        answerExplanation = questions[questionNumber].actual_answer_explanation !== null ? questions[questionNumber].actual_answer_explanation : undefined;
                    }       
                }

                if(potentialAnswers !== undefined) {
                    if(potentialAnswers.indexOf('a.') !== -1 || potentialAnswers.indexOf('b.') !== -1 ||
                    potentialAnswers.indexOf('c.') !== -1 || potentialAnswers.indexOf('d.') !== -1) {
                        randomNumber = 1;
                        multipleChoiceBuiltIn = true;
                    }
                }

                answers = questionType === "multiple" ? potentialAnswers.split(',') : ['true', 'false']; // only two choices for true / false!!!!!

                for(var i=0;i<answers.length;i++) {
                    if(answers[i].indexOf('[COMMA]') !== -1) {
                        answers[i] = answers[i].replaceAll('[COMMA]', ',');
                    }
                }

                if(questionType === "multiple") {
                    if(randomNumber === 1) {
                        A_choice = answers[0];
                        B_choice = answers[1];
                        C_choice = answers[2];
                        D_choice = answers[3];
                    } else if(randomNumber === 2) {
                        A_choice = answers[1];
                        B_choice = answers[3];
                        C_choice = answers[0];
                        D_choice = answers[2];
                    } else if(randomNumber === 3) {
                        A_choice = answers[1];
                        B_choice = answers[2];
                        C_choice = answers[3];
                        D_choice = answers[0];
                    } else if(randomNumber === 4) {
                        A_choice = answers[2];
                        B_choice = answers[3];
                        C_choice = answers[1];
                        D_choice = answers[0];
                    } else {
                        A_choice = answers[3];
                        B_choice = answers[1];
                        C_choice = answers[2];
                        D_choice = answers[0];
                    }
                } else {
                    A_choice = answers[0];
                    B_choice = answers[1]; // no randomness here!
                }
            } else if(questionType === "match") {
                if(choicePositions.length !== 0 && choicePositions[0][0] !== 160) {
                    choicePositions = [
                        [160, 100 + difference, null, false],
                        [160, 180 + difference, null, false],
                        [160, 260 + difference, null, false],
                        [160, 340 + difference, null, false],
                        [600, 100 + difference, null, false],
                        [600, 180 + difference, null, false],
                        [600, 260 + difference, null, false],
                        [600, 340 + difference, null, false]
                    ];
                }
                answer = bonusShellCaught ? incorrectAnswers[questionNumber].actual_answer : questions[questionNumber].actual_answer;			
                answerSansCoords = bonusShellCaught ? incorrectAnswers[questionNumber].actual_answer_sans_coord : questions[questionNumber].actual_answer_sans_coord; // used for displaying the correct answer if and only if the player gets it wrong
                matchAnswerArray = answer.split(','); // should produce an accurate array of the answers
                matchString = ""; // just to make a clear slate
                matchPositions= []; // must be emptied to prevent overlap
                for(var i=0;i<matchAnswerArray.length;i++) {
                    var item = matchAnswerArray[i]; // need to see what is going on
                    item = matchAnswerArray[i].split('->');
                    var firstItem = item[0].split('(')[0];
                    var secondItem = item[1].split('(')[0];

                    firstItem = removeEndSpace(firstItem);
                    secondItem = removeEndSpace(secondItem);

                    var rightSide = item[1];
                    rightSide = rightSide.split(' ');
                    rightSide = rightSide[rightSide.length - 1];
                    rightSide = rightSide.split(';');

                    var leftSide = item[0];
                    leftSide = leftSide.split(' ');
                    leftSide = leftSide[leftSide.length - 1];
                    leftSide = leftSide.split(';');

                    var firstPosition = leftSide[1];
                    var secondPosition = rightSide[1];

                    firstPosition = firstPosition.split(')(')[1];
                    secondPosition = secondPosition.split(')(')[1];

                    firstPosition = +firstPosition.replace(')', '');
                    secondPosition = +secondPosition.replace(')', '');

                    choicePositions[firstPosition][2] = firstItem;
                    choicePositions[secondPosition][2] = secondItem;

                    var xValue1 = +leftSide[0].replace('(', '');
                    var yValue1 = +leftSide[1].split(')(')[0];
                    
                    var xValue2 = +rightSide[0].replace('(', '');
                    var yValue2 = +rightSide[1].split(')(')[0];

                    matchPositions.push(
                        {
                            x1: xValue1,
                            y1: yValue1,
                            x2: xValue2,
                            y2: yValue2,
                            firstItem: firstItem,
                            secondItem: secondItem
                        }
                    );
                    matchString += firstItem + "->" + secondItem;
                    if(i < matchAnswerArray.length - 1) {
                        matchString += ",";
                    }
                }

                choicePositionNumber = 0;
                choicePositionCursorNumber = 4;
            } else if (questionType === "number") {
                answer = bonusShellCaught ? incorrectAnswers[questionNumber].actual_answer : questions[questionNumber].actual_answer;
                answerSansCoords = bonusShellCaught ? incorrectAnswers[questionNumber].actual_answer_sans_coord : questions[questionNumber].actual_answer_sans_coord;
                numberString = "";
                selectedPositions = [];

                if(answerSansCoords.indexOf('REMOVE_BREAK') !== -1) {
                    removeBreak = true;
                    answerSansCoords = answerSansCoords.replaceAll('[REMOVE_BREAK]', '');
                } else {
                    removeBreak = false; // just to see what happens
                }

                var positions = [1,2,3,4,5,6,7,8];
                
                positions = shuffleArray(positions, 'ordering');

                if(choicePositions.length !== 0) { // then, we have a problem that needs to be fixed
                    choicePositions = [];
                    var count = 60;
                    var splitAnswers = answer.split(',');
                    for(var i=0;i<8;i++) {
                        choicePositions.push([110, count + difference, false, null, i + 1]);
                        count += 50;
                        for(var j=0;j<positions.length;j++) {
                            var number = positions[j]; // if randomizing technique works, we will keep this
                            if(number === choicePositions[i][4]) {
                                choicePositions[i][3] = splitAnswers[j];
                            }
                        }
                    }
                }

                choicePositionNumber = choicePositionCursorNumber = 0; // reset it!
            }


            if(!start) {
                start = true; // should force computer to start game
            }

            if(loading) {
                loading = false;
            }

            if(questions.length === 0 && start) {
                noMoreQuestions = true;
            }

            if(newLevelStarted) {
                newLevelStarted = false;
            }
    }
}

async function pauseAndGetAnswers() {
    await sleep(450);
    generateAnswers();
}

function undoMatchChoice() {
    if(selectedPositions.length === 0) {
        return; // there is nothing to remove
    }
    if(questionType === 'match') {
        var firstValueRemoved = selectedPositions.pop()[2];
        var secondValueRemoved = selectedPositions.pop()[2];

        positionNumbers.pop();

        if(positionNumbers.length === 0) {
            startingCursorNumber.push(4);
        }

        choicePositionNumber--;
        startingCursorNumber = positionNumbers[positionNumbers.length - 1];

        if(choicePositionNumber < 0) {
            choicePositionNumber = 0;
        }

        for(var i=0;i<choicePositions.length;i++) {
            if(choicePositions[i][2] === firstValueRemoved || choicePositions[i][2] === secondValueRemoved) {
                choicePositions[i][3] = false;
            }
        }
        choicePositionCursorNumber = startingCursorNumber;
    } else if(questionType === 'number') {
        var valueRemoved = selectedPositions.pop()[3];

        for(var i=0;i<choicePositions.length;i++) {
            if(choicePositions[i][3] === valueRemoved) {
                choicePositions[i][2] = false; // this should work???
            }
        }

        optionNumber--;
    }
}

function choiceSetup(choiceInput) {
    var choiceOutput = choiceInput.split('[BREAK]');

    if(choiceOutput.length === 1) {
        choiceOutput = choiceOutput[0];
    } else if(choiceOutput.length === 2) {
        choiceOutput = choiceOutput[0] + " " + choiceOutput[1];
    } else if(choiceOutput.length === 3) {
        choiceOutput = choiceOutput[0] + " " + choiceOutput[1] + " " + choiceOutput[2];
    }

    return choiceOutput;
} 

function shuffleArray(array, type = null) {
    var m = array.length, t, i;

    while (m) {
        i = Math.floor(Math.random() * m--);

        t = array[m];
        array[m] = array[i];
        array[i] = t;
    }

    if(type !== null && type === "ordering") {
        if(array.toString() === "1,2,3,4,5,6,7,8") {
            return shuffleArray(array, 'ordering'); // run it again; this should be rare, though
        }
    }

    return array;
}

function filterQuestion(questionList) {
    if(questionList[questionNumber].question.indexOf('[IGNORE_ANSWER_BREAK]') !== -1) {
        ignoreAnswerBreak = true;
        console.warn('ignoring answer break');
        return questionList[questionNumber].question.replace('[IGNORE_ANSWER_BREAK]', '');
    } else if(questionList[questionNumber].question.indexOf('[REMOVE_TRIPLE_SPACE]') !== -1) {
        removeTripleSpace = true;
        console.warn('removing three spaces');
        return questionList[questionNumber].question.replace('[REMOVE_TRIPLE_SPACE]', '');
    } else if(questionList[questionNumber].question.indexOf('[REMOVE_QUADRUPLE_SPACE]') !== -1) {
        removeQuadrupleSpace = true;
        console.warn('removing four spaces');
        return questionList[questionNumber].question.replace('[REMOVE_QUADRUPLE_SPACE]', ''); 
    } else { 
        console.warn('turning all special conditions off; won\'t turn them on for a while');
        ignoreAnswerBreak = removeTripleSpace = removeQuadrupleSpace = false; // make sure all of these are false
        return questionList[questionNumber].question;
    }
}
