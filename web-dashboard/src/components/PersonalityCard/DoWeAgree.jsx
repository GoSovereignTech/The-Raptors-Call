/* 

Sparkles the Novel is a  
Unique Genre Blending  autobiographical detail, 
techno-thriller action, 
and practical "Field Notes" is unlike anything else.

It gives the book immense credibility and purpose. 


Mission/Motivation: 
  The "why" behind Sparkles's actions is never in doubt. 
  The transformation from idealist to warrior-protector is earned and justified by the atrocities described. 


Psychological Depth: 
The book doesn't shy away from the complex internal battles—tribalism, trauma, learned helplessness—that are often bigger obstacles than the physical enemy. The "Yes-No Paradox" is a brilliant insight. 


Pacing and Escalation: The narrative escalates effectively from localized defense to large-scale replacement of military units and geopolitical maneuvering, culminating in a massive battle.



The first half of the book sets teg stage 
it begins in Balitmore city where he lives in a luxiry apartment complex near the inner harbor. 
but his mnd is far from the luxious restaurants around him. 
he's focused on the plight of black people both in the usaand abroad. 


This second half of the book is where the scope of Sparkles's mission explodes. It's handled with audacity and tactical creativity.


*/

/* todo 


look for the upated compnent version on deepseek. 

SOURCE: https://chat.deepseek.com/a/chat/s/8996aefd-7954-4a62-8e8a-3f9cb395bef2


STEP #1: CODING REQUIREMENT 
===============================
### 2. **Audit Trails for HIPAA Compliance**
   - **Purpose**: Track all access/modifications to protected health information (PHI).
   - **Requirements**:
     - Log **user authentication** (logins/logouts).
     - Record **PHI access** (e.g., viewing test results).
     - Track **data changes** (e.g., edits to user profiles).
     - Include timestamps, user IDs, and actions performed.
   - **Implementation**:
     - Use AWS CloudTrail or Google Cloud Audit Logs if storing data on HIPAA-compliant servers.
     - For Firebase, enable Firestore audit logging via third-party tools like **Splunk** or **Datadog**.
### 3. **Database Choice: Firebase Firestore**
   - **HIPAA Eligibility**: Firebase (GCP) supports HIPAA compliance if you sign a **Business Associate Agreement (BAA)** and configure:
     - Encryption at rest (enabled by default).
     - Audit trails (via Cloud Audit Logs).
     - Access controls (Firebase Authentication + Firestore Security Rules).
   - **Limitation**: Firestore is NoSQL; ensure PHI is stored only in HIPAA-aligned services (Firestore is included under GCP's BAA).
### 4. **Audit Requirements List**
   Log these events at minimum:
   - User registration/login/logout.
   - Consent submissions (timestamp, user ID, version of consent form).
   - Test order requests (user ID, ordered tests, ordering provider).
   - Access to lab results (who viewed/downloaded results and when).
   - Profile updates (especially health-related fields).
   - Admin actions (e.g., manual overrides).
### 5. **Consent Workflow**
   - **Requirement**: Users **must be authenticated** (logged in) before giving consent to:
     - Verify identity.
     - Link consent to a specific account for audit purposes.
   - **Process**:
     1. User logs in via Firebase Auth.
     2. Completes e-consent form (digital signature + timestamp stored).
     3. Consent payload (name, DOB, etc.) is tied to their account.
### 6. **Authentication Method**
   - Firebase Auth (Google/Gmail, etc.) is **HIPAA-compliant** if:
     - You sign a BAA with Google Cloud.
     - Disable email/password auth (use only OAuth 2.0 for stronger security).
     - Enable multi-factor authentication (MFA) for admin accounts.


STEP #2:  CODING FOR HIPPA COMPLIANCE 
============
### 2. **Audit Trails for HIPAA Compliance**
   - **Purpose**: Track all access/modifications to protected health information (PHI).
   - **Requirements**:
     - Log **user authentication** (logins/logouts).
     - Record **PHI access** (e.g., viewing test results).
     - Track **data changes** (e.g., edits to user profiles).
     - Include timestamps, user IDs, and actions performed.
   - **Implementation**:
     - Use AWS CloudTrail or Google Cloud Audit Logs if storing data on HIPAA-compliant servers.
     - For Firebase, enable Firestore audit logging via third-party tools like **Splunk** or **Datadog**.
### 3. **Database Choice: Firebase Firestore**
   - **HIPAA Eligibility**: Firebase (GCP) supports HIPAA compliance if you sign a **Business Associate Agreement (BAA)** and configure:
     - Encryption at rest (enabled by default).
     - Audit trails (via Cloud Audit Logs).
     - Access controls (Firebase Authentication + Firestore Security Rules).
   - **Limitation**: Firestore is NoSQL; ensure PHI is stored only in HIPAA-aligned services (Firestore is included under GCP's BAA).
### 4. **Audit Requirements List**
   Log these events at minimum:
   - User registration/login/logout.
   - Consent submissions (timestamp, user ID, version of consent form).
   - Test order requests (user ID, ordered tests, ordering provider).
   - Access to lab results (who viewed/downloaded results and when).
   - Profile updates (especially health-related fields).
   - Admin actions (e.g., manual overrides).
### 5. **Consent Workflow**
   - **Requirement**: Users **must be authenticated** (logged in) before giving consent to:
     - Verify identity.
     - Link consent to a specific account for audit purposes.
   - **Process**:
     1. User logs in via Firebase Auth.
     2. Completes e-consent form (digital signature + timestamp stored).
     3. Consent payload (name, DOB, etc.) is tied to their account.
### 6. **Authentication Method**
   - Firebase Auth (Google/Gmail, etc.) is **HIPAA-compliant** if:
     - You sign a BAA with Google Cloud.
     - Disable email/password auth (use only OAuth 2.0 for stronger security).
     - Enable multi-factor authentication (MFA) for admin accounts.


STEP #3: 
=================
Partner with a licensed health care provider with 
active state license 
via 
Partner with licensed physicians in your network (e.g., your colleagues) to sign test requisitions.

Use Quest's "Medically Directed Testing" program: They provide affiliated physicians who order tests on behalf of organizations. Setup involves:

Business credentialing (LLC/docs, NPI number, CLIA waiver if applicable)

Signed service agreement (~4-6 weeks process)

Costs: ~$500-$2,000 setup fee + per-test physician oversight fees ($5-$15/test) 1
=========
BUT THE BEST AND PREFERRED WAY IS THROUGH TELEMEDICINE BECAUSE 
THEY CAN DO THIS INTERNATIONALLY 


   - **Solution**: Partner with a telemedicine provider (e.g., PlushCare, Wheel) that employs physicians licensed in all 50 states. These platforms handle state-specific licensing through their networks.
   - **Internationally** (e.g., UK, Jamaica):
     - Local regulations apply. Example:
       - **UK**: Tests must be ordered by a clinician registered with the General Medical Council (GMC).
       - **Jamaica**: Requires orders from Jamaica Medical Council-licensed providers.
     - **Alternative**: Use local lab partners (e.g., Better2Know in the UK) that handle in-country requirements.


    

 
Fastest Path: Partner with a telemedicine provider (e.g., PlushCare, HiDrB) for test ordering. Implementation: 2-3 weeks.

Direct Quest Setup: ~6-8 weeks for credentialing.

Costs: Initial setup: $1K-$5K; per-test: $50-$300 (lower with insurance).

 // ======================

Recommended Panels:

HIV-1/2 Ag/Ab 4th Gen Test ($85-$110): CDC-recommended for early detection 15

Expanded STI Panel ($149-$282): Covers HIV, syphilis, hepatitis B/C, chlamydia, gonorrhea 5

Pricing:

Cash rates: $85 (HIV only) to $282 (full STI panel) 5

Insurance billing: Most plans cover HIV/STI screening without copay under ACA 3

STEP #2: 
Requirements: Business Associate Agreement (BAA) with Quest, HIPAA-compliant infrastructure.


WORKFLOW  

User consents to testing in MRFS app.

Your partnered physician submits electronic order to Quest.

User visits any of 2,400+ Quest Patient Service Centers (walk-ins accepted)



*/
// DoWeAgree 
import React, {useState} from 'react';
  
import {usaStates} from "./../../helper/utilities.js";

const DoWeAgree = () => {

    const [ questUserFirstName, setQuestFirstName] = useState("");
    const [ questUserLastName, setQuestLastName] = useState("");
    const [ questUserDOB, setQuestDOB] = useState("");
    const [ questUserGaveConsent, setQuestUserGaveConsent] = useState("");
    const [ questUserState, setQuestUserState] = useState("");
    const [ questUserCountry, setQuestUserCountry] = useState("");
    const [ isSTITestingAvailable, setIsSTITestingAvailable ] = useState("");
    const handleSendConsent = () => {
        console.log('sending consent for lab tests.');
        setQuestUserGaveConsent("yes");

        //validation 
        if (!questUserFirstName || 
            !questUserLastName || 
            !questUserDOB || 
            !questUserState ) {
            console.error("one of the params are null");
        }
        // validate for name, date, state format 

       
          
        const payload = {
            questUserFirstName,
            questUserLastName,
            questUserDOB,
            questUserState,
            questUserGaveConsent,
            provider:"standin",
            providerContact:"placehlder", 
            consentDate: Date.now()

        };
         // validate to see if the user previously consented to avoid repeat 
       
         const alreadySubmitted = checkIfUserSubmitted(payload);
    };

    const checkIfUserSubmitted = (payload) => {
        // TODO FINISH 
        return false;
    };

    return (
      
        <div className="doWeAgree">


            <div className="doWeAgree__introduction">
                <h3 className="doWeAgree__header">Suvey: Do We Agree That This is Necessary?</h3>
                <p><b> The Millennium Relationship & Family System</b> 
                    is a relationship/family matching program by Sparkles MD 
                    a graduate of Howard University College of Medicine 
                </p>
                <p> It was designed to solve many relationship & family problems 
                    before they start.
                </p>

                <p> Let's see if you agree - and how much  you would like these advantages</p>
                <div className="doWeAgree__progress_panel">

                    <span><span className="oWeAgree__check hiv-check"></span> HIV Check </span> 
                    <span><span className="oWeAgree__check privay"></span>HIPPA PRIVACY  </span>
                     <span><span className="oWeAgree__check mental-readiness"></span> Mood & Personality </span> 
                    <span><span className="oWeAgree__check compatibilityv"></span>Compatibility Check</span>
                   
                </div>
                <div className="doWeAgree__consent-button">
                    <h4>Are You Ready? </h4>
                    <p>• Cost FREE! via Insurance billing: Most plans cover HIV/STI screening without copay under ACA 3
                    </p>
                    <p>• Location: You can visits any of 2,400+ Quest Patient Service Centers (same-day walk-ins generally accepted) </p>
                       
                    <p>• Time:  On your schedule. It takes only 30 minutes to take the test.</p>
                    <p> Enter your name,  dob then 
                        click the Consent button  
                         - and we'll send your order for the tests blood and urine test (STI/Drugs) to Quest Diagnostic Labs.
                      Welcome Aboard!
                    </p>


                <div> 
                    { isSTITestingAvailable === "" ? (
                        <p>
                            HIV testing is still being set up. <br/> 
                         Please use the other parts of the app.
                        You will be notified when this is ready to go. </p>
                        ):("")
                    } 
                </div>

                <fieldset key="doWeAgree_2025">
                    <div>Your First Name</div>
                    <input
                    type="text" 
                    name="questUserFirstName"
                    value={questUserFirstName}
                    placeholder="First Name"
                    onChange={(e) => {
                        const fname = e.target.value.trim();
                        setQuestFirstName(fname);
                    }}
                    />
                    <div>Your Last Name</div>
                    <input
                    type="text" 
                    name="questUserLastName"
                    value={questUserLastName}
                    placeholder="Last Name"
                    onChange={(e) => {
                        const lname = e.target.value.trim();
                        setQuestLastName(lname);
                    }}
                    />
                    
                    <div> States: </div> 
                    <select
                        name="questUserState" 
                        onChange={(e) =>
                            setQuestUserState(e.target.value.trim())
                        }
                    >
                        {usaStates.map((state) => (
                        <option key={state} value={state}>
                            {state}
                        </option>
                        ))}
                    </select>

                    <div> Country: </div> 
                        <select
                            name="questUserCountry" 
                            onChange={(e) =>
                                setQuestUserCountry(e.target.value.trim())
                            }
                        >
                            {usaStates.map((state) => (
                            <option key={state} value={state}>
                                {state}
                            </option>
                            ))}
                        </select>


         
                            
                        <div> Date </div> 
                            <input
                                type="date"
                                onChange={(e) => setQuestDOB(e.target.value.trim())}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                    handleSendConsent(); // Call the same function used by the Submit button
                                    }
                                }}
                                />
                        </fieldset>
                     
                        <button 
                            type="button"
                            disabled={!isSTITestingAvailable} 
                            onClick={handleSendConsent}>I Consent. Send My Test Order To Quest 
                        </button>

                    

                  <div className="doWeAgree__ALternative-CTA">ALternativley you can go to the left nav and strat with personality tests or anywhere you wish.  and come back to this when you are ready. 
                    The links to these personality tests are always in the 

                  </div>
                </div>
            </div>

 



                <div className="doWeAgree__slideshow">

                    <div className="doWeAgree__story"> 
                        <p><b>ISSUE #1: HIV STATUS</b>
                            <small>If you date random people, do you know their HIV Status?<br/>
                            Most of all, is that Important to you?  </small> 
                        </p>
                        
                    
                        <p><b>Real Story</b>
                            In a <a href="#ViralVideo1">video</a> that viral July 2025, a 55-year-old 
                            man said he met a beautiful young lady from tiktok for a date 
                            - perhaps in her 20s or 30s. He picked her up from walmart
                            and brought her to his house. 
                            She went to take a shower. 
                            Her purse fell in the bedroom 
                            and  her HIV medications came out.<br/> 

                            He asked her about it when she came out of the shower. <br/>
                            She admitted that she is HIV+. and she was not going to tell him.<br/>
                            <br/> 
                            She admitted that if he wanted to have unprotected sex with her, 
                            she would let him, because he did not ask.  <br/>
                            If her HIV Medication did not fall out of her bag, he would have never known. <br/> 
                            He gave her a ride back to the walmart. <br/><br/>
                            Later, he looked at her tiktok account and found out that
                            she is part of a  pretty girl group on social media 
                            who are looking for men to be their sugar daddies
                            --and they are all HIV positive.<br/> 

                            This is just one of many examples of the perils of dating random people. <br/>
                            Date random people get random results. 
                        </p>
                        <p><b> OUR SOLUTION:</b></p>

                        <p><b>The Millennium Relationship & Family System - MRFS - </b>
                         is a match making program for family partners. 
                            Before couples are matched, they complete the following 
                        </p>
                        <ul>
                            <li> personality tests  </li>
                            <li> preferences & values inventory </li> 
                            <li> background check eg., history of domestic violence arrests. sex offender </li>
                            <li><b>A Quest Diagnostic Lab Test</b> </li>
                            <li> and quick interview to confirm everything & answer questions </li>

                        </ul>

                        <p><b>The quest diagnostics lab test</b> clarifies STI and Drug use status. 
                            This has several benefits. 
                            <br/> 
                            BENEFIT #1: <br/>
                            With their Quest Diagnostics result, we can
                             match them up with people based on preferences. 
                              BENEFIT #2: <br/>
                            Know your status - somene tok our diagnostic test and found out 
                            that they were not HIV+ when they thought they were. False posoitives happens.
                        </p>

                        <p>PREFERENCE OPTIONS<br/>
                            FOR EXAMPLE, in the preferences inventory participants have the option to either 
                                <br/>- be matched to someone with HIV+ status 
                                <br/>- or NOT be matched to someone with HIV+ status 

                        
                        </p>

                        <div className="doWeAgree__panel">
                            <div>
                            Is that a Extremely Valuable To You?  
                            
                            <button>Yes</button> <button>No</button>
                            </div>
                            <div>
                            How much would you like this benefit on a scale of 1 to 10 with 10 being the highest. 
                            1  5  10 
                            </div>
                        </div>
     
                    </div>

                    <div className="doWeAgree__story"> 
                        <p><b>ISSUE #2: HIPPA PRIVACY </b>
                            <small>You want to make sure this infomration is safe and secure. 
                            </small> 
                        </p>
                        <p>
                            <b>Real Story</b>
                            In a <a href="#ViralVideo2">video</a>  that went viral it shows that peple 
                            would like to keep this information extremely private. 

                        </p> 


                            <p><b>OUR SOLUTION </b></p>
                            <p>  We use HIPPA Security Protocols 
                                for example<br/>
                                data is always encrypted in transit and in the database.
                                data will never be sold or shared  
                            </p>

                        <div className="doWeAgree__panel">
                            <div>
                            Is that a Extremely Valuable To You?  
                            
                            <button>Yes</button> <button>No</button>
                            </div>
                            <div>
                            How much would you like this benefit on a scale of 1 to 10 with 10 being the highest. 
                            1  5  10 
                            </div>
                        </div>
                    </div> 


                    <div className="doWeAgree__story"> 
                        <p><b>ISSUE #3: MOOD AND PERSONALITY DISORDER </b>
                            <small>People throw on the charm when you first meet them. 
                                But it could take you 6 months to 3 years before you find out a person has a 
                                serious mod aor personality disorder <br/>
                                when you get into those relatinships, it might be extremely difficult to get out of it. 
                                Everyone is at a disadvantage if they don't know about mood or personality issues.
                                
                                Problems maybe  you did not know you have one and are shocked when it messes up your great relationship 
                                <br/> <br/> 
                                Problem maybe he other person did not know and took no steps to live better 
                                <br/> 

                            </small> 

                            

                        </p>
                        <p><b>Real Story</b>
                            In a <a href="#ViralVideo3">video</a>  that went viral, 
                            a doctor me a woman in england - and look at what happened. 
                            This could have been prevented wiht our persnality assement. 
                            
                            

                        </p> 


                        <p><b>OUR SOLUTION FOR  MOOD AND PERSONALITY DISORDER </b>
                                Our Program checks for this very carefully . 
                                <br/><br/>  If you or the person might have one you are informed . 
                                step are given to double check it 
                                and steps are taken to help ensure it does not affects with your lifee, health, relationships or work. 
                                <br/> <br/> 

                                1.  awareness is half the battle <br/>
                                2.  taking steps to address it means a better life. <br/>
                                3. you get the opportunity to opt in in meeting people with specific issues 

                            
                        </p> 
                        <p><b>PREFERENCE OPTIONS</b><br/>
                            FOR EXAMPLE, in the preferences inventory participants have the option
                            to opt-in or opt-out.  
                        </p>
                            <ul>
                                <li> Borderline Personality Disorder    </li> 
                                <li> Bipolar - with negative effects     </li>  
                                <li> Bipolar - with positive effects only.  </li> 
                                <li> Bipolar - with both positive & negative effects   </li> 
                                <li> Extensive History of Domestic Violence  </li> 
                                <li> Schizophrenia   </li> 
                                <li> Depression  </li> 
                                <li> General Anxiety Disorder  </li> 
                                <li> OCD  </li> 
                                <li> etc  </li> 
                            </ul>
                        
                    

                        <div className="doWeAgree__panel">
                            <div>
                            Is that a Extremely Valuable To You?  
                            
                            <button>Yes</button> <button>No</button>
                            </div>
                            <div>
                            How much would you like this benefit on a scale of 1 to 10 with 10 being the highest. 
                        1  5  10 
                            </div>
                        </div>
                    
                    </div>

                    <div className="doWeAgree__story"> 
                        <p><b>ISSUE #4: PREDICTABLE COMPATIBILITY</b>
                            <small>If you date random people, do you know their HIV Status?<br/>
                            Most of all, is that Important to you?  </small> 
                        </p>
                        
                        <p><b>Real Story</b>
                            In a <a href="#ViralVideo4">video</a>  that went viral, 
                            a husband announced that he was  divorcing his wife because she always wants 
                            to get dressed up and goes to clubs - and he wants to stay home.
                            <br/> 

                            He said he was divorcing her on social media while she was standing righ there. 
                            
                
                        
                            
                        </p> 

                        <p><b>OUR SOLUTION  PERSONALITY TEST RESULTS  </b></p>
                        <p> 
                            It was a simple issue.<br/> 
                            they had  incompatible personality traits from the very beginning and it finally reached its boiling point.
                            Their relationship was destined to have this conflict. 
                        
                            We can prevent that from the beginning.


                            In our Millennium Relationship & Family System - our personality tests 
                            check personality traits  - just to avoid matching you with people wth 
                            extreme differences in personality type that would destine the relationship to a real bad time. 
                            
                            <b>EXAMPLE - EXTREMES IN PERSONALITY</b> <br/> 
                            She would have scored highly extroverted  and he would have scored very high in introversion. 
                            That's a conflict waiting to happen unless certain other traits are present - like self confidence <br/> 
                            <br/> 
                            <b>EXAMPLE - SELF CONFIDENCE </b> <br/> 
                            If he was extremely self-confident   -- and knows exactly why she is with him 
                            he wuld feel like she will go outside waste time with other guys and come back to him. <br/> <br/>

                            In my situation my wife was highly extroverted and awlays watned to go out at night where 
                            it is dangerus - and she ran into problems. 
                            But i knw the toher guys are really a wsate of time in general and she's always 
                            coming back - for several very good reasons. 
                            So I wouldn't care if she wants to hang out with her friends. 
                            She's coming back and i have the confidence and awarness to know this. 
                            That could offset those impoatiblities. <br/><br/>



                            <b>EXAMPLE - Cognitive Rigidity </b> 
                            Somene with cognitive rigidity AND a  different communication style or love language  etc 
                            will be a recipee for problems.  if they really beleive things have to be a certain way 
                            then it's better if the ouples are matched on the same things 
                            and lessons are given to reduce the cognitifie regidity . 
                            <br/>
                            This is just a few of many ways that this program matches people on compatibility 
                        </p>


                        <div className="doWeAgree__panel">
                            <div>
                            Is that a Extremely Valuable To You?  
                            
                            <button>Yes</button> <button>No</button>
                            </div>
                            <div>
                            How much would you like this benefit on a scale of 1 to 10 with 10 being the highest. 
                            1  5  10 
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                                   <p>People are not what they seem to be. <br/> 
                     If you prefer not to waste months and years of your life 
                        - on someone who is guaraunteed to be  <br/>
                        - incompatible <br/>
                        - with undiagnosed mood and perosnality disorder  <br/>
                        - or a long history of violence and attachment problems etc 
                      
                        Give our program   try. <br/><br/>
                         We carefully vet everyone and create new awareness and new skills to avoid messing yp your relationships.

                    </p>
                </div>
            </div>
    );

};
export default DoWeAgree;


/*


http://localhost:3000/autho/doWeAgree 

Tiktok/ig  vides t make 
    When it cmes to racism black people 
    i want you to be the salvation of white peple. 

    and they are really cool with that. 


    Here's the situatin 
    Racism is like giving a cat a mouse toy or light tho chase after 
    Many f them have a natural affinitiy to chase the muse 
    in either psitive or negative ways 

    but raicsm is being used to tirkc them 

    and steal their mney and 
    stelal their whole cunry . 

    We cannot have anyone stealing their whle damn cuontry for them 

    because w'ell have even bigger problems. 

    So when white persn does anything racist t yu 
    1. plese remind them not t let the other grup - yu know hwo they are 
    manipulate them with racism  


    racism if you beat their ass they are cool with it it 
     and they'll come back to try to be your friends. 

     for example the usa ws beaten by vietnam - and they are friends in just 4 months 
     the usa was beaten by alqeda / aphghanistan tday they are friends. 
     china pushed ut the usa and europe and today america is trying t be friends. 

     america is just aggressive 
     if you hold grund - they'll cmoe back to partner with you . 

     ]and theya re cl with that that's just the way they are so don't stress 
     jst make sure you are fully prpeared t win 
*/