/************************ 
 * Face Trait Task Test *
 ************************/

import { core, data, sound, util, visual } from './lib/psychojs-2021.2.3.js';
const { PsychoJS } = core;
const { TrialHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'face trait task';  // from the Builder filename that created this script
let expInfo = {'ResponseID': '', 'PROLIFIC_PID': '', 'session': '2'};

const CONFIG = {
  SAVE_DATA_URL: 'save_data.php',
  NEXT_TASK_URL: 'https://app.prolific.com/submissions/complete?cc=CMSY2XX1',
};
function escapeCsvCell(value) {
  if (value === undefined || value === null) {
    return '';
  }
  const text = String(value);
  if (/[",\n\r]/.test(text)) {
    return '"' + text.replace(/"/g, '""') + '"';
  }
  return text;
}

function buildExperimentCsv(experiment) {
  const rows = experiment._trialsData || [];
  if (rows.length === 0) {
    return '\uFEFF';
  }

  const headers = [];
  const seen = new Set();
  for (const row of rows) {
    for (const key of Object.keys(row)) {
      if (!seen.has(key)) {
        seen.add(key);
        headers.push(key);
      }
    }
  }

  const lines = [headers.map(escapeCsvCell).join(',')];
  for (const row of rows) {
    lines.push(headers.map((header) => escapeCsvCell(row[header])).join(','));
  }
  return '\uFEFF' + lines.join('\n');
}

function buildResultsFilename() {
  const participant = expInfo['PROLIFIC_PID'] || expInfo['participant'] || 'PARTICIPANT';
  const date = expInfo['date'] || util.MonotonicClock.getDateStr();
  return participant + '_face_trait_task_' + date + '.csv';
}

function getNextTaskUrl() {
  return CONFIG.NEXT_TASK_URL;
}

async function saveExperimentResults() {
  const csvData = buildExperimentCsv(psychoJS.experiment);
  const filename = buildResultsFilename();
  const response = await fetch(CONFIG.SAVE_DATA_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({filename: filename, data: csvData}),
  });

  if (!response.ok) {
    throw new Error('HTTP ' + response.status + ': ' + response.statusText);
  }

  const result = await response.json();
  if (!result.success) {
    throw new Error(result.error || 'Failed to save data');
  }
  return result;
}

// Start code blocks for 'Before Experiment'
// Choose trial
var choose_trial = Array.from({length: 50}, (_, i) => i);
var randChoice = [...Array(3)].map(() => Math.floor(Math.random() * 11) + 50); // Generating 3 random choices between 50 and 61
choose_trial.push(...randChoice);

console.log(`choose_trial: ${choose_trial}`);

function createFeedbackTextarea(id) {
  const root = document.getElementById('root');
  const textarea = document.createElement('textarea');
  textarea.id = id;
  textarea.style.cssText = [
    'position:absolute',
    'left:50%',
    'top:58%',
    'transform:translate(-50%,-50%)',
    'width:75%',
    'height:18%',
    'font-family:Arial,sans-serif',
    'font-size:16px',
    'padding:10px',
    'z-index:1000',
    'display:none',
    'box-sizing:border-box'
  ].join(';');
  root.appendChild(textarea);
  return textarea;
}

function showFeedbackTextarea(textarea) {
  textarea.value = '';
  textarea.style.display = 'block';
}

function hideFeedbackTextarea(textarea) {
  textarea.style.display = 'none';
}

var acceptContinueClick = false;

function prepareContinueButton(button) {
  button.wasClicked = false;
  button.status = PsychoJS.Status.NOT_STARTED;
  acceptContinueClick = false;
}


// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0, 0, 0]),
  units: 'height',
  waitBlanking: true
});
util.addInfoFromUrl(expInfo);

const experimentResources = [
  {'name': 'face_condition_test.xlsx', 'path': 'face_condition_test.xlsx'},
  {'name': 'image/20.jpg', 'path': 'image/20.jpg'},
  {'name': 'image/24.jpg', 'path': 'image/24.jpg'},
  {'name': 'image/6.jpg', 'path': 'image/6.jpg'},
  {'name': 'face_condition.xlsx', 'path': 'face_condition.xlsx'},
  {'name': 'image/18.jpg', 'path': 'image/18.jpg'},
  {'name': 'image/25.jpg', 'path': 'image/25.jpg'},
  {'name': 'image/31.jpg', 'path': 'image/31.jpg'},
  {'name': 'image/8.jpg', 'path': 'image/8.jpg'},
  {'name': 'image/32.jpg', 'path': 'image/32.jpg'},
  {'name': 'image/50.jpg', 'path': 'image/50.jpg'},
  {'name': 'image/61.jpg', 'path': 'image/61.jpg'},
  {'name': 'image/54.jpg', 'path': 'image/54.jpg'},
  {'name': 'image/fill_img.png', 'path': 'image/fill_img.png'},
  {'name': 'image/28.jpg', 'path': 'image/28.jpg'},
  {'name': 'image/35.jpg', 'path': 'image/35.jpg'},
  {'name': 'image/43.jpg', 'path': 'image/43.jpg'},
  {'name': 'image/47.jpg', 'path': 'image/47.jpg'},
  {'name': 'image/40.jpg', 'path': 'image/40.jpg'},
  {'name': 'image/36.jpg', 'path': 'image/36.jpg'},
  {'name': 'image/34.jpg', 'path': 'image/34.jpg'},
  {'name': 'instruction2.png', 'path': 'instruction2.png'},
  {'name': 'image/26.jpg', 'path': 'image/26.jpg'},
  {'name': 'image/58.jpg', 'path': 'image/58.jpg'},
  {'name': 'image/14.jpg', 'path': 'image/14.jpg'},
  {'name': 'trustworthy.png', 'path': 'trustworthy.png'},
  {'name': 'critical.png', 'path': 'critical.png'},
  {'name': 'image/42.jpg', 'path': 'image/42.jpg'},
  {'name': 'competent.png', 'path': 'competent.png'},
  {'name': 'image/55.jpg', 'path': 'image/55.jpg'},
  {'name': 'image/39.jpg', 'path': 'image/39.jpg'},
  {'name': 'image/53.jpg', 'path': 'image/53.jpg'},
  {'name': 'image/45.jpg', 'path': 'image/45.jpg'},
  {'name': 'image/5.jpg', 'path': 'image/5.jpg'},
  {'name': 'condition.xlsx', 'path': 'condition.xlsx'},
  {'name': 'image/17.jpg', 'path': 'image/17.jpg'},
  {'name': 'image/4.jpg', 'path': 'image/4.jpg'},
  {'name': 'image/22.jpg', 'path': 'image/22.jpg'},
  {'name': 'image/51.jpg', 'path': 'image/51.jpg'},
  {'name': 'image/33.jpg', 'path': 'image/33.jpg'},
  {'name': 'image/48.jpg', 'path': 'image/48.jpg'},
  {'name': 'image/29.jpg', 'path': 'image/29.jpg'},
  {'name': 'image/21.jpg', 'path': 'image/21.jpg'},
  {'name': 'image/46.jpg', 'path': 'image/46.jpg'},
  {'name': 'image/2.jpg', 'path': 'image/2.jpg'},
  {'name': 'image/12.jpg', 'path': 'image/12.jpg'},
  {'name': 'image/15.jpg', 'path': 'image/15.jpg'},
  {'name': 'image/60.jpg', 'path': 'image/60.jpg'},
  {'name': 'image/30.jpg', 'path': 'image/30.jpg'},
  {'name': 'friendly.png', 'path': 'friendly.png'},
  {'name': 'image/59.jpg', 'path': 'image/59.jpg'},
  {'name': 'image/56.jpg', 'path': 'image/56.jpg'},
  {'name': 'image/11.jpg', 'path': 'image/11.jpg'},
  {'name': 'image/19.jpg', 'path': 'image/19.jpg'},
  {'name': 'image/16.jpg', 'path': 'image/16.jpg'},
  {'name': 'image/49.jpg', 'path': 'image/49.jpg'},
  {'name': 'image/9.jpg', 'path': 'image/9.jpg'},
  {'name': 'image/13.jpg', 'path': 'image/13.jpg'},
  {'name': 'image/7.jpg', 'path': 'image/7.jpg'},
  {'name': 'image/38.jpg', 'path': 'image/38.jpg'},
  {'name': 'image/44.jpg', 'path': 'image/44.jpg'},
  {'name': 'image/57.jpg', 'path': 'image/57.jpg'},
  {'name': 'image/52.jpg', 'path': 'image/52.jpg'},
  {'name': 'image/3.jpg', 'path': 'image/3.jpg'},
  {'name': 'image/27.jpg', 'path': 'image/27.jpg'},
  {'name': 'image/1.jpg', 'path': 'image/1.jpg'},
  {'name': 'image/41.jpg', 'path': 'image/41.jpg'},
  {'name': 'image/10.jpg', 'path': 'image/10.jpg'},
  {'name': 'image/37.jpg', 'path': 'image/37.jpg'},
  {'name': 'image/23.jpg', 'path': 'image/23.jpg'}
];

function waitUntilResourcesReady() {
  return function waitUntilResourcesReadyEachFrame() {
    for (const {name} of experimentResources) {
      try {
        psychoJS.serverManager.getResource(name, true);
      } catch (e) {
        return Scheduler.Event.FLIP_REPEAT;
      }
    }
    return Scheduler.Event.NEXT;
  };
}

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(waitUntilResourcesReady());
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(setupRoutineBegin());
flowScheduler.add(setupRoutineEachFrame());
flowScheduler.add(setupRoutineEnd());
flowScheduler.add(welcome1RoutineBegin());
flowScheduler.add(welcome1RoutineEachFrame());
flowScheduler.add(welcome1RoutineEnd());
flowScheduler.add(welcome2RoutineBegin());
flowScheduler.add(welcome2RoutineEachFrame());
flowScheduler.add(welcome2RoutineEnd());
const sessionLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(sessionLoopBegin(sessionLoopScheduler));
flowScheduler.add(sessionLoopScheduler);
flowScheduler.add(sessionLoopEnd);
flowScheduler.add(survey_introRoutineBegin());
flowScheduler.add(survey_introRoutineEachFrame());
flowScheduler.add(survey_introRoutineEnd());
flowScheduler.add(feedback_q1RoutineBegin());
flowScheduler.add(feedback_q1RoutineEachFrame());
flowScheduler.add(feedback_q1RoutineEnd());
flowScheduler.add(feedback_q2RoutineBegin());
flowScheduler.add(feedback_q2RoutineEachFrame());
flowScheduler.add(feedback_q2RoutineEnd());
flowScheduler.add(debriefRoutineBegin());
flowScheduler.add(debriefRoutineEachFrame());
flowScheduler.add(debriefRoutineEnd());
flowScheduler.add(quitPsychoJS, '', true);

if (expInfo['PROLIFIC_PID'] && expInfo['ResponseID']) {
  psychoJS.schedule(flowScheduler);
} else {
  psychoJS.schedule(psychoJS.gui.DlgFromDict({
    dictionary: expInfo,
    title: expName
  }));
  psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); }, flowScheduler, dialogCancelScheduler);
  dialogCancelScheduler.add(quitPsychoJS, '', false);
}

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: experimentResources
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.EXP);


var frameDur;
async function updateInfo() {
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2021.2.3';
  expInfo['OS'] = window.navigator.platform;

  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  expInfo['participant'] = expInfo['PROLIFIC_PID']; // primary ID for CSV filename + participant column

  return Scheduler.Event.NEXT;
}


var setupClock;
var random;
var randint;
var range;
var istest;
var testfaceNum;
var traitnames;
var session_intro_text;
var session_dictionary;
var session_trait;
var interval_txt;
var dictionary;
var warning_message;
var faceimg_width;
var time_lim_fast;
var time_lim_slow;
var welcome1Clock;
var key_resp;
var introduction_text;
var welcome2Clock;
var image_introduction;
var text_2;
var key_resp_4;
var session_beginClock;
var slider_label;
var slider_judge_img;
var session_cmp_number;
var count_face;
var button;
var slider_judge_intro;
var session_intro;
var face_judgmentClock;
var trial_rt;
var question;
var this_slideLabel;
var slider_resp;
var image;
var question_judge;
var slider_face_judge;
var press_space_proceed;
var key_resp_3;
var check_answerClock;
var check_warning;
var check_warning_dur;
var text_5;
var ITIClock;
var polygon;
var text_4;
var session_breakClock;
var button_2;
var interval_text;
var survey_introClock;
var survey_intro_text;
var feedback_q1Clock;
var feedback_q1_text;
var feedback_q1_textarea;
var feedback_q2Clock;
var feedback_q2_text;
var feedback_q2_textarea;
var debriefClock;
var debrief_text;
var button_3;
var prolificRedirectClock;
var completion_codeClock;
var text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "setup"
  setupClock = new util.Clock();
  random = Math.random;
  randint = function(min, maxplusone) {
    return Math.floor(Math.random() * (maxplusone - min) ) + min;
  }
  range = function (size, startAt = 0) {
      return [...Array(size).keys()].map(i => i + startAt);
  }
  
  // save choose_trial
  psychoJS.experiment.addData('ResponseID', expInfo['ResponseID']);
  psychoJS.experiment.addData("choose_trial", choose_trial);
  istest = 0;
  testfaceNum = 2;
  traitnames = ["critical", "competent", "trustworthy", "friendly"];
  session_intro_text = "";
  session_dictionary = "";
  session_trait = "";
  interval_txt = "";
  dictionary = ["Critical: A person who judges others harshly and often makes disapproving comments.", "Competent: A person who is generally efficient and capable of doing things", "Trustworthy: A person who is deserving of trust, demonstrating reliability and integrity.", "Friendly: A person who behaves in a pleasant, kind way toward others."];
  warning_message = "Please focus on the task; warnings will indicate if your response is TOO FAST or TOO SLOW. Additionally, there will be some catch trials where you'll be asked to adjust the slider to a specific position.\n";
  faceimg_width = 200;
  time_lim_fast = 0.2;
  time_lim_slow = 10;
  
  // Initialize components for Routine "welcome1"
  welcome1Clock = new util.Clock();
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  introduction_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'introduction_text',
    text: 'Welcome to the experiment! \n\nThis experiment consists of four sessions and will take approximately 10 minutes. In each session, you will view photos of faces one by one and will be asked to evaluate one characteristic of each face.\n\nYou can take a short break after each session.\nPress <space> to continue',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.03,  wrapWidth: 1.0, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "welcome2"
  welcome2Clock = new util.Clock();
  image_introduction = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_introduction', units : undefined, 
    image : 'instruction2.png', mask : undefined,
    ori : 0.0, pos : [0, (- 0.25)], size : undefined,
    color : new util.Color([1, 1, 1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: 'The example below shows the screens you will see for one face.\nFirst you will see a fixation cross screen, please focus your eyes at the cross. Then a face will appear for a few seconds. You are asked to evaluate the face on a given characteristic (in this example, friendly). You can enter your answer as soon as you have made up your mind.\nTo enter your answer, please use the slider. Draw the red button along the scale to indicate your choice. Then press <space> to confirm. \nOnce you enter your answer, the experiment will automatically move on to the next face. Please make your judgment as QUICKLY and PRECISELY as possible. There may not be a right or wrong answer, so please try to provide your best honest judgment, even if it feels like a guess.\nPress <space> to continue',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.2], height: 0.03,  wrapWidth: 1.0, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  key_resp_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "session_begin"
  session_beginClock = new util.Clock();
  slider_label = ["Not ", "Somewhat not ", "Slightly not ", "Neither not nor ", "Slightly ", "Somewhat ", ""];
  slider_judge_img = "";
  session_cmp_number = 0;
  count_face = 0;
  
  button = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'button',
    text: " I understand. Let's start!",
    pos: [0, (- 0.3)], letterHeight: 0.03,
    size: [0.5, 0.1]
  });
  button.clock = new util.Clock();
  
  slider_judge_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'slider_judge_intro', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0.0, pos : [0, (- 0.1)], size : undefined,
    color : new util.Color([1, 1, 1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  session_intro = new visual.TextStim({
    win: psychoJS.window,
    name: 'session_intro',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.2], height: 0.03,  wrapWidth: 1.0, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  // Initialize components for Routine "face_judgment"
  face_judgmentClock = new util.Clock();
  trial_rt = (- 1);
  question = "";
  this_slideLabel = [];
  
  slider_resp = (- 1);
  
  image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0.0, pos : [0, 0.1], size : undefined,
    color : new util.Color([1, 1, 1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  question_judge = new visual.TextStim({
    win: psychoJS.window,
    name: 'question_judge',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.15)], height: 0.03,  wrapWidth: undefined, ori: 0.0,
    color: new util.Color('black'),  opacity: undefined,
    depth: -4.0 
  });
  
  slider_face_judge = new visual.Slider({
    win: psychoJS.window, name: 'slider_face_judge',
    size: [1.0, 0.02], pos: [0, (- 0.32)], units: 'height',
    labels: [1, 2, 3, 4, 5, 6, 7], ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 0.0, style: ["RATING"],
    color: new util.Color('white'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    fontFamily: 'Open Sans', bold: true, italic: false, depth: -5, 
    flip: true,
  });
  
  press_space_proceed = new visual.TextStim({
    win: psychoJS.window,
    name: 'press_space_proceed',
    text: 'Press <space> to proceed',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: -6.0 
  });
  
  key_resp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "check_answer"
  check_answerClock = new util.Clock();
  check_warning = "";
  check_warning_dur = 0;
  
  text_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_5',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: 1.3, ori: 0.0,
    color: new util.Color('red'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "ITI"
  ITIClock = new util.Clock();
  var ITI_duration = 0.5;
  var warning_txt = ""
  polygon = new visual.ShapeStim ({
    win: psychoJS.window, name: 'polygon', 
    vertices: 'cross', size:[0.05, 0.05],
    ori: 0.0, pos: [0, 0],
    lineWidth: 1.0, lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    opacity: undefined, depth: -1, interpolate: true,
  });
  
  text_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_4',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.15)], height: 0.04,  wrapWidth: 1.0, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "session_break"
  session_breakClock = new util.Clock();
  button_2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'button_2',
    text: 'Start',
    pos: [0, (- 0.3)], letterHeight: 0.03,
    size: [0.3, 0.1]
  });
  button_2.clock = new util.Clock();
  
  interval_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'interval_text',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.03,  wrapWidth: 1.0, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "survey_intro"
  survey_introClock = new util.Clock();
  survey_intro_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'survey_intro_text',
    text: 'Thank you for your participation in our previous tasks. We appreciate your time and contribution to our study. Next, we kindly ask you to complete the following short survey. Your responses are invaluable to our research. We will provide a debriefing of this study at the end.',
    font: 'Open Sans',
    units: undefined,
    pos: [0, 0.05], height: 0.035,  wrapWidth: 0.9, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0
  });

  // Initialize components for Routine "feedback_q1"
  feedback_q1Clock = new util.Clock();
  feedback_q1_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'feedback_q1_text',
    text: 'What do you think this study was about?',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.25], height: 0.04,  wrapWidth: 1.0, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  feedback_q1_textarea = createFeedbackTextarea('feedback_q1_textarea');
  
  // Initialize components for Routine "feedback_q2"
  feedback_q2Clock = new util.Clock();
  feedback_q2_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'feedback_q2_text',
    text: 'Do you have any feedback that could help us improve this study?',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.25], height: 0.04,  wrapWidth: 1.0, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  feedback_q2_textarea = createFeedbackTextarea('feedback_q2_textarea');
  
  // Initialize components for Routine "debrief"
  debriefClock = new util.Clock();
  debrief_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'debrief_text',
    text: 'Debriefing\n\nThank you for participating in this study. The purpose of this study is to examine how people\u2019s social trait judgments are related to their expectations of others\u2019 emotional reactions and their own guilt responses in an interactive setting. During the dot-estimation task, you were told that you were paired with hypothetical partners; however, the partners\u2019 responses and the task feedback were predetermined so that we could systematically examine responses across different outcome conditions. This deception was necessary to study how people respond to situations involving responsibility for another person\u2019s unpleasant outcome. Your responses will remain confidential and will be analyzed only in aggregate. If you have any questions about the study, feel uncomfortable after participating or want to withdraw your responses, please contact the research team.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.05], height: 0.03,  wrapWidth: 0.9, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  button_3 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'button_3',
    text: 'Continue',
    pos: [0, (- 0.35)], letterHeight: 0.03,
    size: [0.3, 0.1]
  });
  button_3.clock = new util.Clock();
  
  // Initialize components for Routine "prolificRedirect"
  prolificRedirectClock = new util.Clock();
  
  // Initialize components for Routine "completion_code"
  completion_codeClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: 'The automatic redirect to Prolific failed.\n\nPlease go to Prolific and enter this completion code: CMSY2XX1',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var setupComponents;
function setupRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'setup'-------
    t = 0;
    setupClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // keep track of which components have finished
    setupComponents = [];
    
    for (const thisComponent of setupComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function setupRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'setup'-------
    // get current time
    t = setupClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of setupComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function setupRoutineEnd() {
  return async function () {
    //------Ending Routine 'setup'-------
    for (const thisComponent of setupComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    // the Routine "setup" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var _key_resp_allKeys;
var welcome1Components;
function welcome1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'welcome1'-------
    t = 0;
    welcome1Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    // keep track of which components have finished
    welcome1Components = [];
    welcome1Components.push(key_resp);
    welcome1Components.push(introduction_text);
    
    for (const thisComponent of welcome1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcome1RoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'welcome1'-------
    // get current time
    t = welcome1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }

    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({keyList: ['space', 't'], waitRelease: false});
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *introduction_text* updates
    if (t >= 0.0 && introduction_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introduction_text.tStart = t;  // (not accounting for frame time here)
      introduction_text.frameNStart = frameN;  // exact frame index
      
      introduction_text.setAutoDraw(true);
    }

    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcome1Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var _pj;
function welcome1RoutineEnd() {
  return async function () {
    //------Ending Routine 'welcome1'-------
    for (const thisComponent of welcome1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    var _pj;
    function _pj_snippets(container) {
        function in_es6(left, right) {
            if (((right instanceof Array) || ((typeof right) === "string"))) {
                return (right.indexOf(left) > (- 1));
            } else {
                if (((right instanceof Map) || (right instanceof Set) || (right instanceof WeakMap) || (right instanceof WeakSet))) {
                    return right.has(left);
                } else {
                    return (left in right);
                }
            }
        }
        container["in_es6"] = in_es6;
        return container;
    }
    _pj = {};
    _pj_snippets(_pj);
    if ((! _pj.in_es6(key_resp.keys, ["", [], null]))) {
        if ((key_resp.keys.slice((- 1))[0] === "t")) {
            istest = 1;
        }
    }
    console.log("Test mode?", istest);
    
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "welcome1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var _key_resp_4_allKeys;
var welcome2Components;
function welcome2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'welcome2'-------
    t = 0;
    welcome2Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    key_resp_4.keys = undefined;
    key_resp_4.rt = undefined;
    _key_resp_4_allKeys = [];
    // keep track of which components have finished
    welcome2Components = [];
    welcome2Components.push(image_introduction);
    welcome2Components.push(text_2);
    welcome2Components.push(key_resp_4);
    
    for (const thisComponent of welcome2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcome2RoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'welcome2'-------
    // get current time
    t = welcome2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *image_introduction* updates
    if (t >= 0.0 && image_introduction.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image_introduction.tStart = t;  // (not accounting for frame time here)
      image_introduction.frameNStart = frameN;  // exact frame index
      
      image_introduction.setAutoDraw(true);
    }

    
    // *text_2* updates
    if (t >= 0.0 && text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_2.tStart = t;  // (not accounting for frame time here)
      text_2.frameNStart = frameN;  // exact frame index
      
      text_2.setAutoDraw(true);
    }

    
    // *key_resp_4* updates
    if (t >= 0.0 && key_resp_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_4.tStart = t;  // (not accounting for frame time here)
      key_resp_4.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_4.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.clearEvents(); });
    }

    if (key_resp_4.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_4.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_4_allKeys = _key_resp_4_allKeys.concat(theseKeys);
      if (_key_resp_4_allKeys.length > 0) {
        key_resp_4.keys = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].name;  // just the last key pressed
        key_resp_4.rt = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcome2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcome2RoutineEnd() {
  return async function () {
    //------Ending Routine 'welcome2'-------
    for (const thisComponent of welcome2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('key_resp_4.keys', key_resp_4.keys);
    if (typeof key_resp_4.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_4.rt', key_resp_4.rt);
        routineTimer.reset();
        }
    
    key_resp_4.stop();
    // the Routine "welcome2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var session;
var currentLoop;
function sessionLoopBegin(sessionLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    session = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'condition.xlsx',
      seed: undefined, name: 'session'
    });
    psychoJS.experiment.addLoop(session); // add the loop to the experiment
    currentLoop = session;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisSession of session) {
      const snapshot = session.getSnapshot();
      sessionLoopScheduler.add(importConditions(snapshot));
      sessionLoopScheduler.add(session_beginRoutineBegin(snapshot));
      sessionLoopScheduler.add(session_beginRoutineEachFrame());
      sessionLoopScheduler.add(session_beginRoutineEnd());
      const face_loopLoopScheduler = new Scheduler(psychoJS);
      sessionLoopScheduler.add(face_loopLoopBegin(face_loopLoopScheduler, snapshot));
      sessionLoopScheduler.add(face_loopLoopScheduler);
      sessionLoopScheduler.add(face_loopLoopEnd);
      sessionLoopScheduler.add(session_breakRoutineBegin(snapshot));
      sessionLoopScheduler.add(session_breakRoutineEachFrame());
      sessionLoopScheduler.add(session_breakRoutineEnd());
      sessionLoopScheduler.add(endLoopIteration(sessionLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


var face_loop;
function face_loopLoopBegin(face_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    face_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'face_condition.xlsx', choose_trial),
      seed: undefined, name: 'face_loop'
    });
    psychoJS.experiment.addLoop(face_loop); // add the loop to the experiment
    currentLoop = face_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisFace_loop of face_loop) {
      const snapshot = face_loop.getSnapshot();
      face_loopLoopScheduler.add(importConditions(snapshot));
      face_loopLoopScheduler.add(face_judgmentRoutineBegin(snapshot));
      face_loopLoopScheduler.add(face_judgmentRoutineEachFrame());
      face_loopLoopScheduler.add(face_judgmentRoutineEnd());
      face_loopLoopScheduler.add(check_answerRoutineBegin(snapshot));
      face_loopLoopScheduler.add(check_answerRoutineEachFrame());
      face_loopLoopScheduler.add(check_answerRoutineEnd());
      face_loopLoopScheduler.add(ITIRoutineBegin(snapshot));
      face_loopLoopScheduler.add(ITIRoutineEachFrame());
      face_loopLoopScheduler.add(ITIRoutineEnd());
      face_loopLoopScheduler.add(endLoopIteration(face_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function face_loopLoopEnd() {
  psychoJS.experiment.removeLoop(face_loop);

  return Scheduler.Event.NEXT;
}


async function sessionLoopEnd() {
  psychoJS.experiment.removeLoop(session);

  return Scheduler.Event.NEXT;
}


var session_number;
var session_trait_dictionary;
var session_beginComponents;
function session_beginRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'session_begin'-------
    t = 0;
    session_beginClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    //const _ = require('lodash');
    //
    //// Generate an array containing numbers from 0 to 49
    //const choose_trial = Array.from({ length: 50 }, (_, i) => i);
    //
    //// Add 3 randomly chosen numbers from 50 to 60 (inclusive)
    //const randomNumbers = _.sampleSize(_.range(50, 61), 3);
    //choose_trial.push(...randomNumbers);
    //
    //console.log("choose trial: ", choose_trial);
    //
    session_number = thisSession.session_serial;
    console.log(("thisSession = " + thisSession.toString()));
    session_trait = traitnames[session_number];
    console.log(("This session is: " + session_trait));
    session_trait_dictionary = dictionary[session_number];
    session_intro_text = ((((((("In this session, you will be asked to evaluate: How " + session_trait) + " is this person?\n\n") + "DICTIONARY\n") + session_trait_dictionary) + "\n\n") + warning_message) + "\nThis is the rating scale you will see:");
    slider_judge_img = (session_trait + ".png");
    console.log(slider_judge_img);
    psychoJS.experiment.addData("session_trait", session_trait);
    session_cmp_number += 1;
    count_face = 0;
    
    slider_judge_intro.setImage(slider_judge_img);
    session_intro.setText(session_intro_text);
    // keep track of which components have finished
    session_beginComponents = [];
    session_beginComponents.push(button);
    session_beginComponents.push(slider_judge_intro);
    session_beginComponents.push(session_intro);
    
    for (const thisComponent of session_beginComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function session_beginRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'session_begin'-------
    // get current time
    t = session_beginClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *button* updates
    if (t >= 0 && button.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button.tStart = t;  // (not accounting for frame time here)
      button.frameNStart = frameN;  // exact frame index
      
      button.setAutoDraw(true);
    }

    if (button.status === PsychoJS.Status.STARTED) {
      // check whether button has been pressed
      if (button.isClicked) {
        if (!button.wasClicked) {
          // store time of first click
          button.timesOn.push(button.clock.getTime());
          // store time clicked until
          button.timesOff.push(button.clock.getTime());
        } else {
          // update time clicked until;
          button.timesOff[button.timesOff.length - 1] = button.clock.getTime();
        }
        if (!button.wasClicked) {
          // end routine when button is clicked
          continueRoutine = false;
          null;
        }
        // if button is still clicked next frame, it is not a new click
        button.wasClicked = true;
      } else {
        // if button is clicked next frame, it is a new click
        button.wasClicked = false
      }
    } else {
      // keep clock at 0 if button hasn't started / has finished
      button.clock.reset();
      // if button is clicked next frame, it is a new click
      button.wasClicked = false;
    }
    
    // *slider_judge_intro* updates
    if (t >= 0.0 && slider_judge_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_judge_intro.tStart = t;  // (not accounting for frame time here)
      slider_judge_intro.frameNStart = frameN;  // exact frame index
      
      slider_judge_intro.setAutoDraw(true);
    }

    
    // *session_intro* updates
    if (t >= 0.0 && session_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      session_intro.tStart = t;  // (not accounting for frame time here)
      session_intro.frameNStart = frameN;  // exact frame index
      
      session_intro.setAutoDraw(true);
    }

    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of session_beginComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function session_beginRoutineEnd() {
  return async function () {
    //------Ending Routine 'session_begin'-------
    for (const thisComponent of session_beginComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    // the Routine "session_begin" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var finish_slide;
var this_sliderLabel;
var image_number;
var _key_resp_3_allKeys;
var face_judgmentComponents;
function face_judgmentRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'face_judgment'-------
    t = 0;
    face_judgmentClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    count_face = (count_face + 1);
    finish_slide = 0;
    this_sliderLabel = (((((((((((((((((((((("(1 = " + slider_label[0]) + session_trait) + ", 2 = ") + slider_label[1]) + session_trait) + ", 3 = ") + slider_label[2]) + session_trait) + ",\n") + "4 = ") + slider_label[3]) + session_trait) + ", 5 = ") + slider_label[4]) + session_trait) + ", \n6 = ") + slider_label[5]) + session_trait) + ", 7 = ") + slider_label[6]) + session_trait) + ")");
    if ((istest && (count_face > testfaceNum))) {
        continueRoutine = false;
        psychoJS.experiment.nextEntry();
    }
    image_number = thisFace_loop.face_serial;
    console.log(image_name);
    if (isCheck) {
        question = check_question;
    } else {
        question = ((("How " + session_trait) + " is this person?\n\n") + this_sliderLabel);
    }
    
    slider_resp = (- 1);
    
    image.setImage(image_name);
    question_judge.setText(question);
    slider_face_judge.reset()
    key_resp_3.keys = undefined;
    key_resp_3.rt = undefined;
    _key_resp_3_allKeys = [];
    // keep track of which components have finished
    face_judgmentComponents = [];
    face_judgmentComponents.push(image);
    face_judgmentComponents.push(question_judge);
    face_judgmentComponents.push(slider_face_judge);
    face_judgmentComponents.push(press_space_proceed);
    face_judgmentComponents.push(key_resp_3);
    
    for (const thisComponent of face_judgmentComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function face_judgmentRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'face_judgment'-------
    // get current time
    t = face_judgmentClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // this can't be auto translated to JS
    if ((slider_face_judge.getRating() !== undefined)){
        finish_slide = 1;
    }
    
    // *image* updates
    if (t >= 0.0 && image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image.tStart = t;  // (not accounting for frame time here)
      image.frameNStart = frameN;  // exact frame index
      
      image.setAutoDraw(true);
    }

    
    // *question_judge* updates
    if (t >= 0.5 && question_judge.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      question_judge.tStart = t;  // (not accounting for frame time here)
      question_judge.frameNStart = frameN;  // exact frame index
      
      question_judge.setAutoDraw(true);
    }

    
    // *slider_face_judge* updates
    if (t >= 0.5 && slider_face_judge.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_face_judge.tStart = t;  // (not accounting for frame time here)
      slider_face_judge.frameNStart = frameN;  // exact frame index
      
      slider_face_judge.setAutoDraw(true);
    }

    
    // *press_space_proceed* updates
    if (((finish_slide == 1)) && press_space_proceed.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      press_space_proceed.tStart = t;  // (not accounting for frame time here)
      press_space_proceed.frameNStart = frameN;  // exact frame index
      
      press_space_proceed.setAutoDraw(true);
    }

    
    // *key_resp_3* updates
    if (((finish_slide == 1)) && key_resp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_3.tStart = t;  // (not accounting for frame time here)
      key_resp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.clearEvents(); });
    }

    if (key_resp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_3.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_3_allKeys = _key_resp_3_allKeys.concat(theseKeys);
      if (_key_resp_3_allKeys.length > 0) {
        key_resp_3.keys = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_3.rt = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of face_judgmentComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function face_judgmentRoutineEnd() {
  return async function () {
    //------Ending Routine 'face_judgment'-------
    for (const thisComponent of face_judgmentComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    question = "";
    
    // there is no 'list' in js. we should use 'Array' instead
    if (Array.isArray(key_resp_3.rt) && key_resp_3.rt.length > 0) {
        trial_rt = Number.parseFloat(key_resp_3.rt[0]);
    } else {
        if (Array.isArray(key_resp_3.rt) && key_resp_3.rt.length === 0) {
            trail_rt = 0;
        } else {
            trial_rt = Number.parseFloat(key_resp_3.rt);
        }
    }
    
    if ((finish_slide === 1)) {
        slider_resp = slider_face_judge.getRating();
    }
    
    psychoJS.experiment.addData('slider_face_judge.response', slider_face_judge.getRating());
    psychoJS.experiment.addData('slider_face_judge.rt', slider_face_judge.getRT());
    psychoJS.experiment.addData('key_resp_3.keys', key_resp_3.keys);
    if (typeof key_resp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_3.rt', key_resp_3.rt);
        routineTimer.reset();
        }
    
    key_resp_3.stop();
    // the Routine "face_judgment" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var check_answerComponents;
function check_answerRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'check_answer'-------
    t = 0;
    check_answerClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    if ((isCheck === 1)) {
        if (((slider_resp > (answer - 0.5)) && (slider_resp < (answer + 0.5)))) {
            check_warning = "";
            check_warning_dur = 0;
        } else {
            check_warning = "Please pay attention to the task!";
            check_warning_dur = 2;
        }
    } else {
        check_warning = "";
        check_warning_dur = 0;
    }
    
    text_5.setText(check_warning);
    // keep track of which components have finished
    check_answerComponents = [];
    check_answerComponents.push(text_5);
    
    for (const thisComponent of check_answerComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function check_answerRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'check_answer'-------
    // get current time
    t = check_answerClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_5* updates
    if (t >= 0.0 && text_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_5.tStart = t;  // (not accounting for frame time here)
      text_5.frameNStart = frameN;  // exact frame index
      
      text_5.setAutoDraw(true);
    }

    frameRemains = 0.0 + check_warning_dur - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_5.setAutoDraw(false);
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of check_answerComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function check_answerRoutineEnd() {
  return async function () {
    //------Ending Routine 'check_answer'-------
    for (const thisComponent of check_answerComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    // the Routine "check_answer" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var ITI_duration;
var warning_txt;
var ITIComponents;
function ITIRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'ITI'-------
    t = 0;
    ITIClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // Define ITI_duration
    ITI_duration = 0.5 + Math.random();
    
    // Determine warning message based on trial_rt
    if (trial_rt < 0.2) {
        warning_txt = "Your judgments may be hasty. Take your time to consider before responding.";
        ITI_duration = 2 + Math.random();;
    } else if (trial_rt > 10) {
        warning_txt = "Your judgments may be delayed. Try to respond more promptly to maintain the pace of the task.";
        ITI_duration = 2 + Math.random();;
    } else {
        warning_txt = "";
    }
    
    if ((istest && (count_face > testfaceNum))) {
        continueRoutine = false;
        psychoJS.experiment.nextEntry();
    }
    text_4.setText(warning_txt);
    // keep track of which components have finished
    ITIComponents = [];
    ITIComponents.push(polygon);
    ITIComponents.push(text_4);
    
    for (const thisComponent of ITIComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function ITIRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'ITI'-------
    // get current time
    t = ITIClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *polygon* updates
    if (t >= 0.0 && polygon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      polygon.tStart = t;  // (not accounting for frame time here)
      polygon.frameNStart = frameN;  // exact frame index
      
      polygon.setAutoDraw(true);
    }

    frameRemains = 0.0 + ITI_duration - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (polygon.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      polygon.setAutoDraw(false);
    }
    
    // *text_4* updates
    if (t >= 0.0 && text_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_4.tStart = t;  // (not accounting for frame time here)
      text_4.frameNStart = frameN;  // exact frame index
      
      text_4.setAutoDraw(true);
    }

    frameRemains = 0.0 + ITI_duration - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_4.setAutoDraw(false);
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of ITIComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ITIRoutineEnd() {
  return async function () {
    //------Ending Routine 'ITI'-------
    for (const thisComponent of ITIComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    // the Routine "ITI" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var session_breakComponents;
function session_breakRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'session_break'-------
    t = 0;
    session_breakClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    if ((session_cmp_number === 4)) {
        continueRoutine = false;
    }
    interval_txt = (((("You have completed Session " + session_cmp_number.toString()) + ". You could take a short break now.\nClick the following button to start Session ") + (session_cmp_number + 1).toString()) + " when you are ready.");
    
    interval_text.setText(interval_txt);
    // keep track of which components have finished
    session_breakComponents = [];
    session_breakComponents.push(button_2);
    session_breakComponents.push(interval_text);
    
    for (const thisComponent of session_breakComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function session_breakRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'session_break'-------
    // get current time
    t = session_breakClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *button_2* updates
    if (t >= 0 && button_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_2.tStart = t;  // (not accounting for frame time here)
      button_2.frameNStart = frameN;  // exact frame index
      
      button_2.setAutoDraw(true);
    }

    if (button_2.status === PsychoJS.Status.STARTED) {
      // check whether button_2 has been pressed
      if (button_2.isClicked) {
        if (!button_2.wasClicked) {
          // store time of first click
          button_2.timesOn.push(button_2.clock.getTime());
          // store time clicked until
          button_2.timesOff.push(button_2.clock.getTime());
        } else {
          // update time clicked until;
          button_2.timesOff[button_2.timesOff.length - 1] = button_2.clock.getTime();
        }
        if (!button_2.wasClicked) {
          // end routine when button_2 is clicked
          continueRoutine = false;
          null;
        }
        // if button_2 is still clicked next frame, it is not a new click
        button_2.wasClicked = true;
      } else {
        // if button_2 is clicked next frame, it is a new click
        button_2.wasClicked = false
      }
    } else {
      // keep clock at 0 if button_2 hasn't started / has finished
      button_2.clock.reset();
      // if button_2 is clicked next frame, it is a new click
      button_2.wasClicked = false;
    }
    
    // *interval_text* updates
    if (t >= 0.0 && interval_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      interval_text.tStart = t;  // (not accounting for frame time here)
      interval_text.frameNStart = frameN;  // exact frame index
      
      interval_text.setAutoDraw(true);
    }

    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of session_breakComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function session_breakRoutineEnd() {
  return async function () {
    //------Ending Routine 'session_break'-------
    for (const thisComponent of session_breakComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    // the Routine "session_break" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var survey_introComponents;
function survey_introRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot);

    //------Prepare to start Routine 'survey_intro'-------
    t = 0;
    survey_introClock.reset();
    frameN = -1;
    continueRoutine = true;
    prepareContinueButton(button_3);

    survey_introComponents = [];
    survey_introComponents.push(survey_intro_text);
    survey_introComponents.push(button_3);

    for (const thisComponent of survey_introComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function survey_introRoutineEachFrame() {
  return async function () {
    t = survey_introClock.getTime();
    frameN = frameN + 1;

    if (t >= 0.0 && survey_intro_text.status === PsychoJS.Status.NOT_STARTED) {
      survey_intro_text.tStart = t;
      survey_intro_text.frameNStart = frameN;
      survey_intro_text.setAutoDraw(true);
    }

    if (t >= 0 && button_3.status === PsychoJS.Status.NOT_STARTED) {
      button_3.tStart = t;
      button_3.frameNStart = frameN;
      button_3.setAutoDraw(true);
    }

    if (button_3.status === PsychoJS.Status.STARTED) {
      if (!acceptContinueClick) {
        if (!button_3.isClicked) {
          acceptContinueClick = true;
        }
      } else if (button_3.isClicked) {
        if (!button_3.wasClicked) {
          button_3.timesOn.push(button_3.clock.getTime());
          button_3.timesOff.push(button_3.clock.getTime());
        } else {
          button_3.timesOff[button_3.timesOff.length - 1] = button_3.clock.getTime();
        }
        if (!button_3.wasClicked) {
          continueRoutine = false;
        }
        button_3.wasClicked = true;
      } else {
        button_3.wasClicked = false;
      }
    } else {
      button_3.clock.reset();
      button_3.wasClicked = false;
    }

    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }

    if (!continueRoutine) {
      return Scheduler.Event.NEXT;
    }

    continueRoutine = false;
    for (const thisComponent of survey_introComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }

    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function survey_introRoutineEnd() {
  return async function () {
    for (const thisComponent of survey_introComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    routineTimer.reset();
    return Scheduler.Event.NEXT;
  };
}


var feedback_q1Components;
function feedback_q1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'feedback_q1'-------
    t = 0;
    feedback_q1Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    prepareContinueButton(button_3);
    showFeedbackTextarea(feedback_q1_textarea);
    // keep track of which components have finished
    feedback_q1Components = [];
    feedback_q1Components.push(feedback_q1_text);
    feedback_q1Components.push(button_3);
    
    for (const thisComponent of feedback_q1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function feedback_q1RoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'feedback_q1'-------
    // get current time
    t = feedback_q1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *feedback_q1_text* updates
    if (t >= 0.0 && feedback_q1_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      feedback_q1_text.tStart = t;  // (not accounting for frame time here)
      feedback_q1_text.frameNStart = frameN;  // exact frame index
      
      feedback_q1_text.setAutoDraw(true);
    }

    
    // *button_3* updates
    if (t >= 0 && button_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_3.tStart = t;  // (not accounting for frame time here)
      button_3.frameNStart = frameN;  // exact frame index
      
      button_3.setAutoDraw(true);
    }

    if (button_3.status === PsychoJS.Status.STARTED) {
      if (!acceptContinueClick) {
        if (!button_3.isClicked) {
          acceptContinueClick = true;
        }
      } else if (button_3.isClicked) {
        if (!button_3.wasClicked) {
          // store time of first click
          button_3.timesOn.push(button_3.clock.getTime());
          // store time clicked until
          button_3.timesOff.push(button_3.clock.getTime());
        } else {
          // update time clicked until;
          button_3.timesOff[button_3.timesOff.length - 1] = button_3.clock.getTime();
        }
        if (!button_3.wasClicked) {
          // end routine when button_3 is clicked
          continueRoutine = false;
          null;
        }
        // if button_3 is still clicked next frame, it is not a new click
        button_3.wasClicked = true;
      } else {
        // if button_3 is clicked next frame, it is a new click
        button_3.wasClicked = false
      }
    } else {
      // keep clock at 0 if button_3 hasn't started / has finished
      button_3.clock.reset();
      // if button_3 is clicked next frame, it is a new click
      button_3.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of feedback_q1Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function feedback_q1RoutineEnd() {
  return async function () {
    //------Ending Routine 'feedback_q1'-------
    for (const thisComponent of feedback_q1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('feedback_q1', feedback_q1_textarea.value);
    hideFeedbackTextarea(feedback_q1_textarea);
    // the Routine "feedback_q1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var feedback_q2Components;
function feedback_q2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'feedback_q2'-------
    t = 0;
    feedback_q2Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    prepareContinueButton(button_3);
    showFeedbackTextarea(feedback_q2_textarea);
    // keep track of which components have finished
    feedback_q2Components = [];
    feedback_q2Components.push(feedback_q2_text);
    feedback_q2Components.push(button_3);
    
    for (const thisComponent of feedback_q2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function feedback_q2RoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'feedback_q2'-------
    // get current time
    t = feedback_q2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *feedback_q2_text* updates
    if (t >= 0.0 && feedback_q2_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      feedback_q2_text.tStart = t;  // (not accounting for frame time here)
      feedback_q2_text.frameNStart = frameN;  // exact frame index
      
      feedback_q2_text.setAutoDraw(true);
    }

    
    // *button_3* updates
    if (t >= 0 && button_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_3.tStart = t;  // (not accounting for frame time here)
      button_3.frameNStart = frameN;  // exact frame index
      
      button_3.setAutoDraw(true);
    }

    if (button_3.status === PsychoJS.Status.STARTED) {
      if (!acceptContinueClick) {
        if (!button_3.isClicked) {
          acceptContinueClick = true;
        }
      } else if (button_3.isClicked) {
        if (!button_3.wasClicked) {
          // store time of first click
          button_3.timesOn.push(button_3.clock.getTime());
          // store time clicked until
          button_3.timesOff.push(button_3.clock.getTime());
        } else {
          // update time clicked until;
          button_3.timesOff[button_3.timesOff.length - 1] = button_3.clock.getTime();
        }
        if (!button_3.wasClicked) {
          // end routine when button_3 is clicked
          continueRoutine = false;
          null;
        }
        // if button_3 is still clicked next frame, it is not a new click
        button_3.wasClicked = true;
      } else {
        // if button_3 is clicked next frame, it is a new click
        button_3.wasClicked = false
      }
    } else {
      // keep clock at 0 if button_3 hasn't started / has finished
      button_3.clock.reset();
      // if button_3 is clicked next frame, it is a new click
      button_3.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of feedback_q2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function feedback_q2RoutineEnd() {
  return async function () {
    //------Ending Routine 'feedback_q2'-------
    for (const thisComponent of feedback_q2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('feedback_q2', feedback_q2_textarea.value);
    hideFeedbackTextarea(feedback_q2_textarea);
    // the Routine "feedback_q2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var debriefComponents;
function debriefRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'debrief'-------
    t = 0;
    debriefClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    prepareContinueButton(button_3);
    // keep track of which components have finished
    debriefComponents = [];
    debriefComponents.push(debrief_text);
    debriefComponents.push(button_3);
    
    for (const thisComponent of debriefComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function debriefRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'debrief'-------
    // get current time
    t = debriefClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *debrief_text* updates
    if (t >= 0.0 && debrief_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      debrief_text.tStart = t;  // (not accounting for frame time here)
      debrief_text.frameNStart = frameN;  // exact frame index
      
      debrief_text.setAutoDraw(true);
    }

    
    // *button_3* updates
    if (t >= 0 && button_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      button_3.tStart = t;  // (not accounting for frame time here)
      button_3.frameNStart = frameN;  // exact frame index
      
      button_3.setAutoDraw(true);
    }

    if (button_3.status === PsychoJS.Status.STARTED) {
      if (!acceptContinueClick) {
        if (!button_3.isClicked) {
          acceptContinueClick = true;
        }
      } else if (button_3.isClicked) {
        if (!button_3.wasClicked) {
          // store time of first click
          button_3.timesOn.push(button_3.clock.getTime());
          // store time clicked until
          button_3.timesOff.push(button_3.clock.getTime());
        } else {
          // update time clicked until;
          button_3.timesOff[button_3.timesOff.length - 1] = button_3.clock.getTime();
        }
        if (!button_3.wasClicked) {
          // end routine when button_3 is clicked
          continueRoutine = false;
          null;
        }
        // if button_3 is still clicked next frame, it is not a new click
        button_3.wasClicked = true;
      } else {
        // if button_3 is clicked next frame, it is a new click
        button_3.wasClicked = false
      }
    } else {
      // keep clock at 0 if button_3 hasn't started / has finished
      button_3.clock.reset();
      // if button_3 is clicked next frame, it is a new click
      button_3.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of debriefComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function debriefRoutineEnd() {
  return async function () {
    //------Ending Routine 'debrief'-------
    for (const thisComponent of debriefComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    // the Routine "debrief" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    return Scheduler.Event.NEXT;
  };
}


var prolificRedirectComponents;
function prolificRedirectRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot);
    
    //------Prepare to start Routine 'prolificRedirect'-------
    if (psychoJS.experiment.isEntryEmpty()) {
      psychoJS.experiment.nextEntry();
    }
    if (typeof psychoJS.experiment.save === 'function') {
      await psychoJS.experiment.save();
    }
    window.location.replace(PROLIFIC_COMPLETION_URL);
    
    t = 0;
    prolificRedirectClock.reset();
    frameN = -1;
    continueRoutine = true;
    routineTimer.add(REDIRECT_FALLBACK_DELAY_SEC);
    prolificRedirectComponents = [];
    
    for (const thisComponent of prolificRedirectComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function prolificRedirectRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'prolificRedirect'-------
    t = prolificRedirectClock.getTime();
    frameN = frameN + 1;
    
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    if (!continueRoutine) {
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;
    for (const thisComponent of prolificRedirectComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function prolificRedirectRoutineEnd() {
  return async function () {
    routineTimer.reset();
    return Scheduler.Event.NEXT;
  };
}


var completion_codeComponents;
function completion_codeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //------Prepare to start Routine 'completion_code'-------
    t = 0;
    completion_codeClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // keep track of which components have finished
    completion_codeComponents = [];
    completion_codeComponents.push(text);
    
    for (const thisComponent of completion_codeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function completion_codeRoutineEachFrame() {
  return async function () {
    //------Loop for each frame of Routine 'completion_code'-------
    // get current time
    t = completion_codeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }

    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of completion_codeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function completion_codeRoutineEnd() {
  return async function () {
    //------Ending Routine 'completion_code'-------
    for (const thisComponent of completion_codeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    return Scheduler.Event.NEXT;
  };
}


function endLoopIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        const thisTrial = snapshot.getCurrentTrial();
        if (typeof thisTrial === 'undefined' || !('isTrials' in thisTrial) || thisTrial.isTrials) {
          psychoJS.experiment.nextEntry(snapshot);
        }
      }
    return Scheduler.Event.NEXT;
    }
  };
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  psychoJS.experiment.experimentEnded = true;

  try {
    await saveExperimentResults();
    console.log('Data saved successfully');
  } catch (error) {
    console.error('Error saving data:', error);
    if (isCompleted) {
      const proceed = confirm(
        'Warning: There was an error saving your data. Continue to the next task anyway?'
      );
      if (!proceed) {
        psychoJS.gui.dialog({error: 'Could not save data. Please contact the researcher.'});
        return Scheduler.Event.QUIT;
      }
    } else {
      psychoJS.gui.dialog({error: 'Could not save data. Please contact the researcher.'});
      return Scheduler.Event.QUIT;
    }
  }

  try {
    psychoJS._scheduler.stop();
    psychoJS.window.close();
    if (psychoJS._window && typeof psychoJS._window.closeFullScreen === 'function') {
      psychoJS._window.closeFullScreen();
    }
  } catch (cleanupError) {
    console.warn('Cleanup error:', cleanupError);
  }

  if (isCompleted) {
    window.location.href = getNextTaskUrl();
  } else if (message) {
    window.alert(message);
  }

  return Scheduler.Event.QUIT;
}
