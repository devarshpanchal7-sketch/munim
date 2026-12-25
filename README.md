# Munim: build guide (no Terminal needed)

Munim is a bookkeeper for small shops that lives in WhatsApp. You text it sales and expenses, and "today" gives the day's profit.
Everything below is clicking in a web browser. Do one part per day. Each part ends with a check, so you always know it worked.

The three things you'll make: a GitHub repo (stores the code), a Vercel site (runs the code), and a Twilio WhatsApp sandbox (connects WhatsApp to the site). Part 4 adds a Supabase database so Munim remembers entries.

---------------------------------------------------------------
PART 1: Put the code on GitHub (about 20 minutes)
---------------------------------------------------------------
1. Double-click munim-starter.zip in your Downloads. You get a folder called munim.
2. Go to https://github.com and sign in (or sign up, free).
3. Click the + at the top right, then New repository.
4. Repository name: munim. Choose Public. Do NOT tick "Add a README". Click Create repository.
5. On the next page, click the small link "uploading an existing file".
6. Open the munim folder in Finder. Press Cmd+A to select everything INSIDE it (app, package.json, setup.sql, README.md). Drag all of it onto the GitHub page.
   Important: drag what is inside the folder, not the munim folder itself.
7. Wait until all files show in the list, then click the green Commit changes button.
CHECK: your repo page shows app, package.json, setup.sql and README.md at the top level.

---------------------------------------------------------------
PART 2: Put it online with Vercel (about 15 minutes)
---------------------------------------------------------------
1. Go to https://vercel.com and click Sign Up / Log In, then Continue with GitHub.
2. Click Add New, then Project. Find munim in the list and click Import.
3. Leave every setting as it is (it detects Next.js). Click Deploy. Wait about 1 minute.
4. When you see the celebration screen, click Continue to Dashboard. Copy your site address under Domains (it looks like munim-abc123.vercel.app).
CHECK: open https://YOUR-ADDRESS/api/whatsapp in your browser. It says "Munim is running (echo mode)."

---------------------------------------------------------------
PART 3: Connect WhatsApp with the Twilio sandbox (about 15 minutes)
---------------------------------------------------------------
1. Go to https://www.twilio.com/try-twilio and sign up (free trial). Verify your email and phone.
2. In the Twilio Console, open the left menu: Messaging, then Try it out, then Send a WhatsApp message.
3. The page shows a sandbox number (usually +1 415 523 8886) and a code like "join blue-tiger". On your phone, open WhatsApp and send that exact code to that number. You get a confirmation reply.
4. On the same Twilio page, click the Sandbox settings tab. In "When a message comes in", paste:
   https://YOUR-ADDRESS/api/whatsapp
   Make sure the method next to it says POST. Click Save.
CHECK: send "hello" to the sandbox number on WhatsApp. Munim replies "Munim got: hello".
(That is day 1 done: a WhatsApp bot that answers.)

---------------------------------------------------------------
PART 4: Give Munim a memory with Supabase (about 20 minutes)
---------------------------------------------------------------
1. Go to https://supabase.com and sign in (your FIT FORTY account is fine). Click New project.
2. Name: munim. Create a database password and save it in your notes. Region: West US. Click Create new project and wait about 2 minutes.
3. In the left sidebar click SQL Editor, then New query.
4. Open setup.sql from your munim folder (right-click, Open With, TextEdit). Copy everything, paste it into the SQL Editor, click Run.
   You should see "Success. No rows returned".
5. Click Project Settings (the gear at the bottom left), then API Keys (or API).
   Copy two things into your notes:
   a) the Project URL (looks like https://abcdefg.supabase.co)
   b) the secret key: called "service_role" on older projects, or a "Secret key" that starts with sb_secret_ on newer ones.
   This key is private. Never post it on GitHub, LinkedIn, in a screenshot or in a chat.
CHECK: in the left sidebar, Table Editor shows a table called entries.

---------------------------------------------------------------
PART 5: Connect the database and test (about 15 minutes)
---------------------------------------------------------------
1. In Vercel, open your munim project, then Settings, then Environment Variables.
2. Add the first one. Key: SUPABASE_URL  Value: your Project URL. Click Save.
3. Add the second one. Key: SUPABASE_SERVICE_ROLE_KEY  Value: your secret key. Click Save.
4. Click the Deployments tab. On the top deployment, click the three dots, then Redeploy, then Redeploy again. Wait for Ready.
5. Open https://YOUR-ADDRESS/api/whatsapp. It now says "Munim is running (database connected)."
6. On WhatsApp, send these one at a time and read each reply:
   sold 20 samosa 200
   sold 10 kachori 150
   spent 500 oil
   today
CHECK: the last reply says "Today: sales Rs 350, expenses Rs 500, profit Rs -150." In Supabase, Table Editor, entries now has 3 rows.

---------------------------------------------------------------
PART 6: Record the 60 second demo (about 30 minutes)
---------------------------------------------------------------
1. On your iPhone, add Screen Recording to Control Center if it isn't there (Settings, Control Center).
2. Start a screen recording, open the WhatsApp chat with Munim and send:
   hello / sold 20 samosa 200 / sold 15 vada pav 300 / spent 400 oil / today
3. Stop the recording. Trim it to under 60 seconds in Photos.
4. Optional voice-over (3 lines): "Small shop owners track money on paper. Munim lets them do it by WhatsApp. Here's a day of sales in 20 seconds."
5. Upload to YouTube as Unlisted and copy the link. Add the link to your portfolio and to this README.
CHECK: you have one link you can paste into every email: the demo video.

---------------------------------------------------------------
IF SOMETHING BREAKS
---------------------------------------------------------------
- Vercel build failed with "Couldn't find any pages or app directory": you uploaded the munim folder itself. Fix: Vercel, Settings, General, Root Directory, type munim, Save, then Redeploy.
- WhatsApp sends no reply: check the sandbox URL ends with /api/whatsapp and the method is POST. If you haven't messaged the sandbox for 3 days, send the join code again.
- Reply says "Something went wrong" or "Could not save": the Supabase values in Vercel are wrong or you forgot to Redeploy. Re-paste both, Save, Redeploy.
- Anything else: in Vercel open the latest deployment, then Logs. Copy the red error and paste it to Claude in chat.
