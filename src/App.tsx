import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Intermediate';
const TEST_UNIT = '8';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. It’s very hot. Would you mind ________ the window?'], options: ['you open', 'opening', 'to open'], correct: 1, explanation: 'After the polite request phrase "would you mind", we always use the gerund (-ing) form of the verb.' },
        { id: 'g2', text: ['2. ‘I’ve bought a new car.’ Joe said he ________ a new car.'], options: ['bought', 'has bought', 'had bought'], correct: 2, explanation: 'When reporting a statement originally in the present perfect ("I’ve bought"), the tense shifts back to the past perfect ("had bought").' },
        { id: 'g3', text: ['3. In the UK, ________ is banned in all public places these days.'], options: ['to smoke', 'smoking', 'smoke'], correct: 1, explanation: 'When an action is the subject of a sentence, we typically use the gerund (-ing) form as a noun.' },
        { id: 'g4', text: ['4. ‘You must make a complaint.’ She said I ________ make a complaint.'], options: ['could', 'had to', 'have to'], correct: 1, explanation: 'The reported speech equivalent of the modal verb "must" for obligation is "had to".' },
        { id: 'g5', text: ['5. ‘Do you like working here?’ He asked me ________ working there.'], options: ['if I liked', 'if I did like', 'if you liked'], correct: 0, explanation: 'For yes/no questions in reported speech, we use "if" or "whether" and shift the present tense ("like") to the past tense ("liked").' },
        { id: 'g6', text: ['6. She’s really good at ________ names.'], options: ['remembering', 'to remember', 'remember'], correct: 0, explanation: 'After a preposition like "at", we must use the gerund (-ing) form of the verb.' },
        { id: 'g7', text: ['7. ‘When were you born?’ She asked him when ________.'], options: ['was he born', 'you were born', 'he was born'], correct: 2, explanation: 'In reported questions, the word order shifts from the interrogative to standard subject-verb statement order ("he was born").' },
        { id: 'g8', text: ['8. I asked the shop assistant ________ me.'], options: ['for help', 'to help', 'help'], correct: 1, explanation: 'The verb "ask" takes an object ("the shop assistant") followed by the to-infinitive ("to help").' },
        { id: 'g9', text: ['9. The teacher told me ________ talking.'], options: ['that I stop', 'that I stopped', 'to stop'], correct: 2, explanation: 'When reporting commands or instructions, we use "tell" + object ("me") + to-infinitive ("to stop").' },
        { id: 'g10', text: ['10. I hope your job interview goes well. Don’t forget ________ lots of questions!'], options: ['to ask', 'asking', 'ask'], correct: 0, explanation: '"Forget" followed by a to-infinitive refers to remembering to perform a duty or action in the future.' },
        { id: 'g11', text: ['11. ________ online is boring – you can’t try anything on!'], options: ['To shop', 'Shop', 'Shopping'], correct: 2, explanation: 'When an activity functions as the subject of the sentence, we use the gerund (-ing) form.' },
        { id: 'g12', text: ['12. The policeman told me ________ drive so fast.'], options: ['to', 'not to', 'not'], correct: 1, explanation: 'To report a negative command, we place "not" directly before the to-infinitive ("not to drive").' },
        { id: 'g13', text: ['13. My boss doesn’t let me ________ coffee during meetings.'], options: ['drink', 'to drink', 'drinking'], correct: 0, explanation: 'The verb "let" is followed by an object and the bare infinitive (the verb without "to").' },
        { id: 'g14', text: ['14. She ________ me that she was French, but she lived in Berlin.'], options: ['told', 'said', 'asked'], correct: 0, explanation: 'We use "told" when it is followed immediately by a personal object ("me"). "Said" is not followed directly by a person object without "to".' },
        { id: 'g15', text: ['15. ‘I’ll help you.’ He said he ________ me.'], options: ['help', 'would help', 'helped'], correct: 1, explanation: 'The modal "will" in direct speech shifts back to "would" in reported speech.' },
        { id: 'g16', text: ['16. ‘I spoke to my boss.’ He said that he ________ to his boss.'], options: ['would speak', 'had spoken', 'speaks'], correct: 1, explanation: 'The past simple ("spoke") shifts back one tense to the past perfect ("had spoken") when reported.' },
        { id: 'g17', text: ['17. ‘Are you good at maths?’ She ________ if I was good at maths.'], options: ['told', 'said', 'asked'], correct: 2, explanation: '"Asked" is the correct reporting verb for presenting a question.' },
        { id: 'g18', text: ['18. I’m saving up ________ a new laptop.'], options: ['to buy', 'for buying', 'so I buy'], correct: 0, explanation: 'We use the to-infinitive to express the purpose or intention of an action (why you are saving up).' },
        { id: 'g19', text: ['19. Can you ask the manager ________ and see us?'], options: ['come', 'coming', 'to come'], correct: 2, explanation: 'The verb "ask" takes an object ("the manager") followed by the to-infinitive ("to come") when requesting an action.' },
        { id: 'g20', text: ['20. I went online ________ what’s on at the cinema tonight.'], options: ['finding out', 'for find out', 'to find out'], correct: 2, explanation: 'The to-infinitive ("to find out") is the correct form to express the purpose of going online.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) the correct word(s) for the definitions, A, B, or C.\nb Tick (✓) the correct ending, A, B, or C, to form the noun.\nc Tick (✓) A, B, or C to complete the sentences with work words.',
      questions: [
        { id: 'v1', text: ['1. to wear clothes in a shop before you buy them'], options: ['put on', 'try on', 'fit'], correct: 1, explanation: 'To "try on" is the specific phrasal verb for testing clothes in a shop to see if they fit.' },
        { id: 'v2', text: ['2. you can find books but not buy them at this place'], options: ['bookshop', 'library', 'outlet store'], correct: 1, explanation: 'A "library" is a place where books are lent to people, whereas a bookshop sells them.' },
        { id: 'v3', text: ['3. you need one of these if you want a refund for something you’ve bought'], options: ['till', 'receipt', 'price'], correct: 1, explanation: 'A "receipt" is the printed proof of purchase required for a refund.' },
        { id: 'v4', text: ['4. when you look good in something you wear, it ________ you'], options: ['suits', 'fits', 'goes with'], correct: 0, explanation: 'If clothes look attractive on you, they "suit" you. If they are the right size, they "fit".' },
        { id: 'v5', text: ['5. you use one of these if you have a lot of shopping, for example in a supermarket'], options: ['suitcase', 'trolley', 'basket'], correct: 1, explanation: 'A "trolley" is a large cart with wheels used in supermarkets. A basket is carried by hand.' },
        { id: 'v6', text: ['6. deliver'], options: ['-al', '-ment', '-y'], correct: 2, explanation: 'Adding "-y" to deliver creates the noun "delivery".' },
        { id: 'v7', text: ['7. argu'], options: ['-al', '-ment', '-ation'], correct: 1, explanation: 'Adding "-ment" creates the noun "argument".' },
        { id: 'v8', text: ['8. attach'], options: ['-ment', '-ing', '-ation'], correct: 0, explanation: 'Adding "-ment" to attach creates the noun "attachment".' },
        { id: 'v9', text: ['9. respons'], options: ['-ation', '-e', '-ment'], correct: 1, explanation: 'Adding "-e" creates the noun "response".' },
        { id: 'v10', text: ['10. complain'], options: ['-ation', '-ment', '-t'], correct: 2, explanation: 'Adding "-t" to complain creates the noun "complaint".' },
        { id: 'v11', text: ['11. achieve'], options: ['-ment', '-ation', '-al'], correct: 0, explanation: 'Adding "-ment" to achieve creates the noun "achievement".' },
        { id: 'v12', text: ['12. explan'], options: ['-ation', '-ity', '-tion'], correct: 0, explanation: 'Adding "-ation" to explan creates the noun "explanation".' },
        { id: 'v13', text: ['13. compens'], options: ['-ment', '-ation', '-e'], correct: 1, explanation: 'Adding "-ation" creates the noun "compensation".' },
        { id: 'v14', text: ['14. Abril’s just had a ________ ! She’s a senior manager now.'], options: ['resignation', 'qualification', 'promotion'], correct: 2, explanation: 'A "promotion" is an advancement in rank or position at work.' },
        { id: 'v15', text: ['15. My current job is temporary. I’m looking for a ________ job.'], options: ['permanent', 'full-time', 'part-time'], correct: 0, explanation: 'The direct opposite of a temporary job is a "permanent" one.' },
        { id: 'v16', text: ['16. That new company looks great. I’m going to ________ for a job there.'], options: ['work', 'apply', 'resign'], correct: 1, explanation: 'You "apply" for a job to formally request employment.' },
        { id: 'v17', text: ['17. It’s a ________ job. I only work three hours a day.'], options: ['full-time', 'part-time', 'temporary'], correct: 1, explanation: 'Working only three hours a day makes it a "part-time" job.' },
        { id: 'v18', text: ['18. In the UK most men ________ when they are 65.'], options: ['retire', 'resign', 'are self-employed'], correct: 0, explanation: 'To "retire" means to leave your job and stop working completely, usually because of age.' },
        { id: 'v19', text: ['19. Juan was unhappy in his job so he ________ and found another one.'], options: ['retired', 'was sacked', 'resigned'], correct: 2, explanation: 'To "resign" means to voluntarily leave a job.' },
        { id: 'v20', text: ['20. Diana’s company was doing badly and she was made ________.'], options: ['retired', 'redundant', 'resigned'], correct: 1, explanation: 'To be "made redundant" is the formal term for losing your job because the company no longer needs you.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['p<b>ai</b>d', 'ch<b>ai</b>r', 'f<b>ai</b>r'], correct: 0, explanation: '"Paid" uses the /eɪ/ (ay) diphthong. "Chair" and "fair" both share the /eə/ (air) sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['obt<b>ai</b>n', 'p<b>ai</b>nting', 'questionn<b>ai</b>re'], correct: 2, explanation: '"Questionnaire" uses the /eə/ (air) sound. "Obtain" and "painting" both share the /eɪ/ (ay) diphthong.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['em<b>ai</b>l', 's<b>ai</b>d', 'compl<b>ai</b>n'], correct: 1, explanation: '"Said" uses the short /e/ vowel sound. "Email" and "complain" both share the /eɪ/ (ay) diphthong.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['tr<b>ai</b>n', '<b>ai</b>rline', 'rep<b>ai</b>r'], correct: 0, explanation: '"Train" uses the /eɪ/ (ay) diphthong. "Airline" and "repair" both share the /eə/ (air) sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['cl<b>ai</b>m', 'barg<b>ai</b>n', 'cert<b>ai</b>n'], correct: 0, explanation: '"Claim" uses the /eɪ/ (ay) diphthong. "Bargain" and "certain" both share the unstressed /ɪ/ or /ə/ sound.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['o|ver|<b>TIME</b>', '<b>O</b>|ver|time', 'o|<b>VER</b>|time'], correct: 1, explanation: 'The word "overtime" has primary stress on the first syllable (O-ver-time).' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>RE</b>|tire|ment', 're|<b>TIRE</b>|ment', 're|tire|<b>MENT</b>'], correct: 1, explanation: 'The word "retirement" has primary stress on the second syllable (re-TIRE-ment).' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>PER</b>|ma|nent', 'per|<b>MA</b>|nent', 'per|ma|<b>NENT</b>'], correct: 0, explanation: 'The word "permanent" has primary stress on the first syllable (PER-ma-nent).' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['qua|li|<b>FI</b>|ca|tions', 'qua|li|fi|<b>CA</b>|tions', 'qua|li|fi|ca|<b>TIONS</b>'], correct: 1, explanation: 'The word "qualifications" has primary stress on the fourth syllable (qua-li-fi-CA-tions).' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>RE</b>|dun|dant', 're|<b>DUN</b>|dant', 're|dun|<b>DANT</b>'], correct: 1, explanation: 'The word "redundant" has primary stress on the second syllable (re-DUN-dant).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}