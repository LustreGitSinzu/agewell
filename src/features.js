(() => {
  const originalHome = V.home
  const originalJobs = V.jobs
  const originalApply = V.apply
  const originalOrg = V.org
  const originalOrgRegistration = V['org-reg']

  const projects = [
    {
      id: 'EP-1042',
      title: 'Build a customer booking portal',
      requirements: 'React, responsive design, booking workflows',
      budget: '₦250,000',
      period: '6 weeks',
      owner: 'Amina Yusuf',
      ownerContact: 'amina@example.test · 0800 000 0000',
      discloseOwner: false,
      organisation: 'Confidential project owner',
      mentor: 'Tunde Bakare',
      contractor: 'Daniel Okoro',
      status: 'In progress',
      quality: 'Mentor monitoring',
      progress: 45,
      payout: 'Held pending completion',
    },
  ]
  let projectOwnerName = 'Amina Yusuf'
  let contractorAccount = 'Daniel Okoro'
  let nextProject = 1043
  let businessProfile = {
    name: 'Paystack Labs',
    description: 'Technology and product services for growing teams.',
    services: 'Product development, software engineering',
  }
  let assessment = null

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[character])
  const h = (tag, text, attributes = '') =>
    `<${tag}${attributes ? ` ${attributes}` : ''}>${text}</${tag}>`
  const projectStatus = (project) =>
    `<span class="st ${project.status === 'Completed' ? 'ok' : 'w'}">${project.status}</span>`
  const projectProgress = (project) =>
    `<div class="meta">Progress · ${project.progress}%</div><div class="progress-line"><i style="width:${project.progress}%"></i></div>`
  const privateMessage = (who) =>
    `<div class="privacy-note"><b>Privacy controls.</b> ${who}</div>`
  const mentorOptions = (selected) =>
    ['Daniel Okoro', 'Mariam Bello', 'Emeka Nwosu']
      .map((name) => `<option${name === selected ? ' selected' : ''}>${name}</option>`)
      .join('')
  const statusOptions = (selected) =>
    [
      selected,
      ...['Reviewing', 'In progress', 'Needs support', 'Quality review', 'Completed'].filter(
        (name) => name !== selected,
      ),
    ]

  const projectCallout = () => `
    <section class="band">
      <div class="lede">
        <div>
          <span class="eyebrow">Agewell E-Project Contractor</span>
          <h2>Turn skills into project opportunities.</h2>
          <p>A mentor recommends a contractor, coordinates delivery and checks quality. Project-owner identity stays private from the contractor.</p>
        </div>
      </div>
      <div class="feature-grid">
        <div class="card"><h3>Have a project?</h3><p class="meta">Share the brief, requirements, budget and delivery period.</p><a class="btn sm p" href="#project-submit">Submit a project</a></div>
        <div class="card"><h3>Find contract work</h3><p class="meta">See mentor-recommended work in a confidential workspace.</p><a class="btn sm" href="#contractor">Contractor dashboard</a></div>
        <div class="card"><h3>Mentor or supervisor?</h3><p class="meta">Recommend contractors, connect both parties and oversee quality.</p><a class="btn sm" href="#mentor-projects">Mentor dashboard</a></div>
      </div>
    </section>`

  V.home = () => {
    let markup = originalHome()
    markup = markup.replace(
      `<a class="btn" href="#" onclick="sc('opps');return false">See opportunities</a>`,
      `<a class="btn" href="#" onclick="sc('opps');return false">See opportunities</a> <a class="btn test" href="#career-test">Take a career test</a>`,
    )
    return markup.replace('<section class="band"><div class="cta">', `${projectCallout()}<section class="band"><div class="cta">`)
  }

  OJ.push(
    [
      'Federal University of Lagos',
      'BSc Computer Science admission',
      'Admission',
      'ICT',
      'Lagos',
      '4 years',
      '30 Sep',
      '200 places',
      'Five O’Level credits including English and Mathematics',
      '₦85,000 per session',
      'https://example.edu/admissions/computer-science',
    ],
    [
      'National Institute for Digital Skills',
      'Professional Data Analytics programme',
      'Admission',
      'Business',
      'Abuja',
      '9 months',
      '15 Oct',
      '60 places',
      'Secondary school certificate and basic computer skills',
      '₦120,000 total',
      'https://example.edu/programmes/data-analytics',
    ],
  )

  V.jobs = () => {
    let markup = originalJobs()
    markup = markup.replace(
      `onclick="fq(this,'Fellowship')">Fellowship</button>`,
      `onclick="fq(this,'Fellowship')">Fellowship</button><button aria-pressed="${JF == 'Admission'}" onclick="fq(this,'Admission')">Admission</button>`,
    )
    markup = markup
      .replace(
        'Internships, practicum and jobs',
        'Opportunities, programmes and admissions',
      )
      .replace(
        'SIWES, teaching practice, clinical placements, graduate schemes and vacancies. Every listing is approved by Agewell.',
        'Search one shared directory for SIWES, jobs, training programmes and admissions. Review programme requirements, fees and deadlines before applying.',
      )
    return markup
  }

  V.apply = () => {
    const markup = originalApply()
    const opportunity = OJ[J]
    if (opportunity[2] !== 'Admission' || !opportunity[10]) return markup
    return markup.replace(
      'Real employers never ask you to pay to apply.',
      `Programme fees: ${opportunity[9] || 'See institution details.'}<br><a href="${opportunity[10]}" target="_blank" rel="noopener noreferrer">Open the institution’s official application page</a><br>Real employers never ask you to pay to apply.`,
    )
  }

  const careerOptions = (id, label, options) => `
    <label class="lb" for="${id}">${label}</label>
    <select id="${id}">
      <option value="">Choose an option</option>
      ${options.map(([value, name]) => `<option value="${value}">${name}</option>`).join('')}
    </select>`

  const careerRecommendations = {
    technology: {
      title: 'Technology and digital products',
      roles: ['AI product specialist', 'Cybersecurity analyst', 'Software developer'],
      skills: 'Digital problem-solving, data literacy and responsible AI fundamentals',
      pathway: 'Try a beginner coding or cybersecurity course, build a small portfolio project and ask a mentor to review your plan.',
      strengthRoles: { 'problem-solving': 'Cybersecurity analyst', communication: 'AI product specialist', analysis: 'Data analyst', building: 'Software developer' },
      workStyles: { people: 'AI product specialist', data: 'Data analyst', 'hands-on': 'Software developer' },
      mentor: 'career',
    },
    health: {
      title: 'Health and wellbeing',
      roles: ['Health informatics analyst', 'Public health data officer', 'Clinical research coordinator'],
      skills: 'Research methods, communication and health-data awareness',
      pathway: 'Explore a public-health or health-informatics course and seek supervised project or practicum experience.',
      strengthRoles: { 'problem-solving': 'Clinical research coordinator', communication: 'Public health educator', analysis: 'Health informatics analyst', building: 'Health technology specialist' },
      workStyles: { people: 'Public health educator', data: 'Health informatics analyst', 'hands-on': 'Health technology specialist' },
      mentor: 'academic',
    },
    creativity: {
      title: 'Creative work and communication',
      roles: ['UX researcher', 'Digital content strategist', 'Service designer'],
      skills: 'User research, writing, visual communication and portfolio development',
      pathway: 'Create a case study for a real-world problem, then request feedback from a design or communications mentor.',
      strengthRoles: { 'problem-solving': 'Service designer', communication: 'Digital content strategist', analysis: 'UX researcher', building: 'Product designer' },
      workStyles: { people: 'UX researcher', data: 'UX researcher', 'hands-on': 'Product designer' },
      mentor: 'career',
    },
    business: {
      title: 'Business, finance and operations',
      roles: ['Business intelligence analyst', 'Fintech operations associate', 'Sustainability reporting analyst'],
      skills: 'Spreadsheet and data analysis, financial literacy and stakeholder communication',
      pathway: 'Build confidence with spreadsheets and data visualisation, then apply those skills in a small business project.',
      strengthRoles: { 'problem-solving': 'Fintech operations associate', communication: 'Fintech customer success lead', analysis: 'Business intelligence analyst', building: 'Product operations specialist' },
      workStyles: { people: 'Fintech customer success lead', data: 'Business intelligence analyst', 'hands-on': 'Product operations specialist' },
      mentor: 'career',
    },
    climate: {
      title: 'Climate, energy and agriculture',
      roles: ['Climate data analyst', 'Renewable energy technician', 'Agri-tech operations associate'],
      skills: 'Data interpretation, field research and environmental fundamentals',
      pathway: 'Look for an introductory climate or renewable-energy course and practical field experience in your area.',
      strengthRoles: { 'problem-solving': 'Renewable energy technician', communication: 'Climate programme coordinator', analysis: 'Climate data analyst', building: 'Agri-tech operations associate' },
      workStyles: { people: 'Climate programme coordinator', data: 'Climate data analyst', 'hands-on': 'Renewable energy technician' },
      mentor: 'academic',
    },
  }

  const careerResultMarkup = (answer) => {
    const recommendation = careerRecommendations[answer.interest]
    const roles = [
      recommendation.strengthRoles[answer.strength],
      recommendation.workStyles[answer.workStyle],
      ...recommendation.roles,
    ].filter((role, index, matches) => matches.indexOf(role) === index).slice(0, 3)
    return `
      <div class="card">
        <span class="eyebrow">Your exploration snapshot</span>
        <h2>${recommendation.title}</h2>
        <p class="meta">Based on your interest in ${recommendation.title.toLowerCase()}, your strength in ${answer.strengthLabel.toLowerCase()} and your preference for ${answer.styleLabel.toLowerCase()}.</p>
        <h3 style="margin-top:20px">Career paths to explore</h3>
        <div class="feature-actions">${roles.map((role) => `<span class="tag">${role}</span>`).join('')}</div>
        <h3 style="margin-top:20px">Skills to build</h3><p>${recommendation.skills}</p>
        <h3>Suggested learning pathway</h3><p>${recommendation.pathway}</p>
        <div class="feature-actions"><a class="btn p" href="#mentors">Talk to a mentor</a><a class="btn" href="#jobs">Explore training and opportunities</a></div>
        <p class="meta" style="margin-bottom:0">This is an introductory exploration based on your selections, not a validated aptitude test. Career trends change; use the result as a starting point and discuss it with a mentor.</p>
      </div>`
  }

  window.generateCareerResult = () => {
    const interest = document.getElementById('ct-interest')?.value || ''
    const strength = document.getElementById('ct-strength')?.value || ''
    const workStyle = document.getElementById('ct-work')?.value || ''
    if (!need(['ct-interest', 'ct-strength', 'ct-work'])) return

    assessment = {
      interest,
      strength,
      workStyle,
      strengthLabel: document.getElementById('ct-strength').selectedOptions[0].text,
      styleLabel: document.getElementById('ct-work').selectedOptions[0].text,
    }
    document.getElementById('career-result').innerHTML = careerResultMarkup(assessment)
  }

  window.resetCareerTest = () => {
    assessment = null
    go()
  }

  V['career-test'] = () => `
    <section class="band" style="border:0;max-width:760px;margin:auto">
      <span class="eyebrow">Lemu AI Career Connect · Career discovery</span>
      ${H1('Take a career test')}
      <p style="color:var(--mute);max-width:58ch">Stop guessing. Explore career directions that connect your interests and strengths to relevant skills, learning pathways and emerging fields.</p>
      <div class="card">
        <h2>What sounds most interesting to you?</h2>
        <p class="meta">Choose the options that feel closest to you today. There are no wrong answers.</p>
        ${careerOptions('ct-interest', 'Area you are curious about', [
          ['technology', 'Technology and digital products'],
          ['health', 'Health and wellbeing'],
          ['creativity', 'Creative work and communication'],
          ['business', 'Business, finance and operations'],
          ['climate', 'Climate, energy and agriculture'],
        ])}
        ${careerOptions('ct-strength', 'A strength you would like to use', [
          ['problem-solving', 'Solving problems'],
          ['communication', 'Explaining ideas and listening'],
          ['analysis', 'Finding patterns in information'],
          ['building', 'Making or improving things'],
        ])}
        ${careerOptions('ct-work', 'The kind of work you want to explore', [
          ['people', 'Working with people'],
          ['data', 'Working with information and data'],
          ['hands-on', 'Practical, hands-on work'],
        ])}
        <button class="btn p" style="margin-top:18px" onclick="generateCareerResult()">Show my career directions</button>
      </div>
      <div id="career-result" aria-live="polite" style="margin-top:18px">${assessment ? `${careerResultMarkup(assessment)}<button class="btn" style="margin-top:14px" onclick="resetCareerTest()">Start a new exploration</button>` : ''}</div>
    </section>`

  DN['project-owner'] = [
    ['project-owner', 'Overview'],
    ['project-submit', 'Submit a project'],
    ['jobs', 'Opportunities'],
  ]
  DN.contractor = [
    ['contractor', 'Overview'],
    ['jobs', 'Opportunities'],
  ]
  DN['mentor-projects'] = [
    ['mentor-projects', 'E-Projects'],
    ['mentor', 'Mentor dashboard'],
  ]
  DN.mentor.push(['mentor-projects', 'E-Projects'])
  DN.admin.push(['project-admin', 'E-Projects'])

  window.submitEProject = () => {
    if (!need(['ep-title', 'ep-requirements', 'ep-budget', 'ep-period', 'ep-name', 'ep-contact'])) return
    const project = {
      id: `EP-${nextProject++}`,
      title: document.getElementById('ep-title').value.trim(),
      requirements: document.getElementById('ep-requirements').value.trim(),
      budget: `₦${document.getElementById('ep-budget').value.trim()}`,
      period: document.getElementById('ep-period').value.trim(),
      owner: document.getElementById('ep-name').value.trim(),
      ownerContact: document.getElementById('ep-contact').value.trim(),
      discloseOwner: document.getElementById('ep-consent').checked,
      organisation: 'Confidential project owner',
      mentor: 'Awaiting mentor review',
      contractor: '',
      status: 'Awaiting mentor review',
      quality: 'Not started',
      progress: 0,
      payout: 'Not collected in this preview',
    }
    projectOwnerName = project.owner
    projects.unshift(project)
    location.hash = 'project-owner'
  }

  window.epAssignContractor = (id) => {
    const project = projects.find((item) => item.id === id)
    const select = document.getElementById(`contractor-choice-${id}`)
    if (!project || !select) return
    project.contractor = select.value
    project.mentor = 'Tunde Bakare'
    project.status = 'Matched — private introduction pending'
    toast(`Recommendation saved for ${project.id}`)
    go()
  }

  window.switchContractorAccount = (name) => {
    contractorAccount = name
    go()
  }

  window.epUpdateProject = (id) => {
    const project = projects.find((item) => item.id === id)
    const status = document.getElementById(`project-status-${id}`)?.value
    const progress = document.getElementById(`project-progress-${id}`)?.value
    const progressValue = Number(progress)
    if (!project || !status || progress === undefined || progress.trim() === '') return
    if (!Number.isFinite(progressValue) || progressValue < 0 || progressValue > 100) {
      toast('Progress must be a number from 0 to 100')
      return
    }
    project.status = status
    project.progress = progressValue
    project.quality = status === 'Completed' ? 'Mentor quality review complete' : status
    if (status === 'Completed') project.payout = 'Awaiting Agewell admin review'
    toast(`Project ${project.id} updated`)
    go()
  }

  window.epMarkPayoutReady = (id) => {
    const project = projects.find((item) => item.id === id)
    if (!project) return
    if (project.status !== 'Completed' || project.quality !== 'Mentor quality review complete') {
      toast('A completed project and mentor quality review are required first')
      return
    }
    project.payout = 'Ready for finance approval'
    toast('Marked ready for finance approval — no payment was made')
    go()
  }

  window.epContactMentor = () =>
    toast('Mentor contact is available in the production project workspace.')
  window.epContactOwner = () =>
    toast('Private owner contact details are available to the assigned mentor.')
  window.epContactContractor = () =>
    toast('Private contractor contact details are available to the assigned mentor.')
  window.epOpenChat = () =>
    toast('Confidential messaging preview only; no message was sent.')
  window.epSendFeedback = () =>
    toast('Feedback preview saved locally; no message was sent.')

  const ownerProjects = () => projects.filter((project) => project.owner === projectOwnerName)
  const ownerRows = () =>
    ownerProjects()
      .map(
        (project) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
              <div><span class="eyebrow">${project.id}</span><h3>${escapeHtml(project.title)}</h3></div>${projectStatus(project)}
            </div>
            <p class="meta">${escapeHtml(project.requirements)} · ${escapeHtml(project.period)} · Budget ${escapeHtml(project.budget)}</p>
            ${projectProgress(project)}
            <p class="meta">Mentor: ${escapeHtml(project.mentor)}${project.contractor ? ` · Recommended contractor: ${escapeHtml(project.contractor)}` : ''}</p>
            <div class="feature-actions"><button class="btn sm" onclick="epContactMentor()">Contact my mentor</button>${project.contractor ? '<button class="btn sm p" onclick="epOpenChat()">Open confidential project chat</button>' : ''}</div>
            ${project.status === 'Completed' ? '<label class="lb" for="ep-feedback">Feedback on the completed project</label><textarea id="ep-feedback" placeholder="Share feedback for the mentor and contractor"></textarea><button class="btn sm" style="margin-top:10px" onclick="epSendFeedback()">Send feedback</button>' : ''}
          </div>`,
      )
      .join('')

  V['project-owner'] = () =>
    dh(
      'project-owner',
      'project-owner',
      `${H1(`Project owner dashboard`)}
       <p style="color:var(--mute)">Welcome, ${escapeHtml(projectOwnerName)}. Your mentor coordinates recommendations, delivery, quality checks and feedback.</p>
       <div class="stats"><div><b>${ownerProjects().length}</b><span>Your projects</span></div><div><b>${ownerProjects().filter((project) => project.status !== 'Completed').length}</b><span>In progress or review</span></div><div><b>Private</b><span>Your identity is hidden from contractors until you agree to disclose it</span></div></div>
       ${privateMessage('Contractors see your project brief and an anonymous owner label. Your assigned mentor can see both parties’ identities.')}
       <div class="feature-actions"><a class="btn p" href="#project-submit">Submit a project</a><a class="btn" href="#jobs">Explore existing opportunities</a></div>
       <div class="band"><div class="lede"><div><h2>Your projects</h2><p>Track mentor recommendations, progress, quality review and completion.</p></div></div><div class="feature-grid">${ownerRows() || '<div class="card">No projects yet. Submit a project brief to get started.</div>'}</div></div>`,
    )

  V['project-submit'] = () =>
    dh(
      'project-owner',
      'project-submit',
      `<a class="back" href="#project-owner">← Project owner dashboard</a>
       ${H1('Submit a project')}
       <p style="color:var(--mute)">Agewell reviews the brief and assigns a mentor to recommend and coordinate a suitable contractor.</p>
       ${privateMessage('Your contact details are available to the assigned mentor only. They are not shown to contractors.')}
       <div class="card" style="max-width:740px">
         ${fd('Project title','ep-title',{p:'For example: Build a customer booking portal'})}
         ${fd('Project details and requirements','ep-requirements',{a:true,p:'Describe the outcome, required skills, tools and deliverables.'})}
         <div class="g2"><div>${fd('Budget (₦)','ep-budget',{t:'number',p:'For example: 250000'})}</div><div>${fd('Expected delivery period','ep-period',{p:'For example: 6 weeks'})}</div></div>
         <h3 style="margin-top:20px">Private project owner details</h3>
         ${fd('Your name or organisation','ep-name',{v:escapeHtml(projectOwnerName)})}
         ${fd('Private email or phone','ep-contact',{p:'Visible to your assigned mentor only'})}
         <label class="ck"><input id="ep-consent" type="checkbox"> I agree to share my name with the recommended contractor. My contact details remain private.</label>
         <button class="btn p" style="margin-top:18px" onclick="submitEProject()">Submit project for mentor review</button>
       </div>`,
    )

  V.contractor = () => {
    const assignedProjects = projects.filter((item) => item.contractor === contractorAccount)
    return dh(
      'contractor',
      'contractor',
      `${H1('E-Project Contractor dashboard')}
       <label class="lb" for="contractor-account">Contractor account preview</label>
       <select id="contractor-account" style="max-width:320px" onchange="switchContractorAccount(this.value)">${mentorOptions(contractorAccount)}</select>
       <p style="color:var(--mute)">Mentor-recommended contracts, with project coordination and quality review.</p>
       <div class="stats"><div><b>${assignedProjects.length}</b><span>Recommended projects</span></div><div><b>${assignedProjects[0] ? `${assignedProjects[0].progress}%` : '—'}</b><span>Current project progress</span></div><div><b>${assignedProjects[0] ? escapeHtml(assignedProjects[0].period) : '—'}</b><span>Next delivery period</span></div></div>
       ${privateMessage('Project-owner identity stays confidential unless they agree to share it. Direct contact details remain private; use the confidential project chat.')}
       <div class="feature-grid" style="margin-top:20px">${assignedProjects.length ? assignedProjects.map((project) => `
         <div class="card"><span class="eyebrow">${project.id} · Recommended by ${escapeHtml(project.mentor)}</span><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2>${escapeHtml(project.title)}</h2>${projectStatus(project)}</div>
           <p>${escapeHtml(project.requirements)}</p><p class="meta">Budget ${escapeHtml(project.budget)} · Delivery ${escapeHtml(project.period)} · Owner: ${project.discloseOwner ? escapeHtml(project.owner) : 'Confidential project owner'}</p>
           ${projectProgress(project)}
           <div class="feature-actions"><button class="btn p" onclick="epOpenChat()">Open confidential owner chat</button><button class="btn" onclick="epContactMentor()">Contact assigned mentor</button></div>
           <p class="meta">Your mentor coordinates discussions, monitors progress and reviews quality before completion.</p>
         </div>`).join('') : '<div class="card">No mentor-recommended projects for this account yet. Your mentor will contact you when a project is assigned.</div>'}</div>`,
    )
  }

  V['mentor-projects'] = () =>
    dh(
      'mentor-projects',
      'mentor-projects',
      `${H1('E-Project mentor dashboard')}
       <p style="color:var(--mute)">Manage project owners, contractor recommendations and delivery alongside your mentees.</p>
       <div class="stats"><div><b>${projects.length}</b><span>Project records</span></div><div><b>${projects.filter((project) => project.status !== 'Completed').length}</b><span>Active engagements</span></div><div><b>${projects.filter((project) => project.status === 'Completed').length}</b><span>Quality-reviewed</span></div></div>
       <div class="privacy-note"><b>Mentor access.</b> You can see both parties’ identities and private contact details, project requirements, budget, progress and quality notes. Contractors do not see owner identity without consent.</div>
       <div class="feature-grid" style="margin-top:18px">${projects
         .map(
           (project) => `
             <div class="card">
               <span class="eyebrow">${project.id} · ${projectStatus(project)}</span>
               <h2>${escapeHtml(project.title)}</h2>
               <p class="meta">${escapeHtml(project.requirements)}</p>
               <div class="tw"><table style="min-width:0"><tbody>
                 <tr><th>Project owner</th><td>${escapeHtml(project.owner)} · ${escapeHtml(project.ownerContact)}</td></tr>
                 <tr><th>Contractor</th><td>${escapeHtml(project.contractor || 'Not yet recommended')}</td></tr>
                 <tr><th>Budget / delivery</th><td>${escapeHtml(project.budget)} · ${escapeHtml(project.period)}</td></tr>
                 <tr><th>Quality / payout</th><td>${escapeHtml(project.quality)} · ${escapeHtml(project.payout)}</td></tr>
               </tbody></table></div>
               ${projectProgress(project)}
               <label class="lb" for="contractor-choice-${project.id}">Recommend a contractor</label>
               <select id="contractor-choice-${project.id}">${mentorOptions()}</select>
               <button class="btn sm p" style="margin-top:10px" onclick="epAssignContractor('${project.id}')">Save recommendation and connect parties</button>
               <div class="g2" style="margin-top:16px">
                 <div>${fd('Project status',`project-status-${project.id}`,{s:statusOptions(project.status)})}</div>
                 <div>${fd('Progress (%)',`project-progress-${project.id}`,{t:'number',v:String(project.progress)})}</div>
               </div>
               <div class="feature-actions"><button class="btn sm" onclick="epUpdateProject('${project.id}')">Save progress and quality review</button><button class="btn sm" onclick="epContactOwner()">Contact project owner</button><button class="btn sm" onclick="epContactContractor()">Contact contractor</button></div>
             </div>`,
         )
         .join('')}</div>`,
    )

  const originalAdmin = V.admin
  V.admin = () =>
    originalAdmin().replace(
      '<div class="stats">',
      `<div class="feature-callout" style="margin:18px 0"><div><span class="eyebrow">Project contracting</span><h2>Manage E-Projects and finance review</h2><p>Review project records, mentor quality assessments and payment readiness in one place.</p></div><a class="btn p" href="#project-admin">Open E-Project admin</a></div><div class="stats">`,
    )

  V['project-admin'] = () =>
    dh(
      'admin',
      'project-admin',
      `${H1('E-Project administration')}
       <p style="color:var(--mute)">Admin oversees project records, collection and disbursement after mentor-confirmed satisfactory completion.</p>
       <div class="stats"><div><b>${projects.length}</b><span>Total projects</span></div><div><b>${projects.filter((project) => project.status === 'Completed').length}</b><span>Completed and reviewed</span></div><div><b>Finance review</b><span>Payment release control</span></div></div>
       <div class="privacy-note"><b>Approval prototype.</b> Payment collection, escrow, fees and disbursements are not connected in this preview. Configure payment providers, party splits and approvals before launch.</div>
       <div class="feature-grid" style="margin-top:18px">${projects
         .map(
           (project) => `
             <div class="card">
               <span class="eyebrow">${project.id} · ${projectStatus(project)}</span><h2>${escapeHtml(project.title)}</h2>
               <div class="tw"><table style="min-width:0"><tbody>
                 <tr><th>Owner identity</th><td>${escapeHtml(project.owner)} · ${escapeHtml(project.ownerContact)}</td></tr>
                 <tr><th>Contractor</th><td>${escapeHtml(project.contractor || 'Pending recommendation')}</td></tr>
                 <tr><th>Assigned mentor</th><td>${escapeHtml(project.mentor)}</td></tr>
                 <tr><th>Budget / delivery</th><td>${escapeHtml(project.budget)} · ${escapeHtml(project.period)}</td></tr>
                 <tr><th>Quality</th><td>${escapeHtml(project.quality)}</td></tr>
                 <tr><th>Disbursement state</th><td>${escapeHtml(project.payout)}</td></tr>
               </tbody></table></div>
               ${projectProgress(project)}
               <button class="btn sm p" style="margin-top:12px" onclick="epMarkPayoutReady('${project.id}')">Mark ready for finance approval</button>
             </div>`,
         )
         .join('')}</div>`,
    )

  const originalOrgMenu = DN.org
  originalOrgMenu[0][1] = 'Business & opportunities'

  V.org = () => {
    let markup = originalOrg()
    markup = markup.replace(
      '<div class="stats">',
      `<div class="card"><span class="eyebrow">Business profile preview</span><h2>${escapeHtml(businessProfile.name)}</h2><p>${escapeHtml(businessProfile.description)}</p><p class="meta"><b>Products and services:</b> ${escapeHtml(businessProfile.services)}</p><a href="#org-reg" class="btn sm">Edit business profile</a></div><div class="stats">`,
    )
    markup = markup.replace(
      '<option>Fellowship</option></select>',
      '<option>Fellowship</option><option>Admission</option></select>',
    )
    markup = markup.replace(
      '<select id="oy">',
      '<select id="oy" onchange="toggleAdmissionFields()">',
    )
    markup = markup.replace(
      '<label class="lb" for="oh">How to apply</label><textarea id="oh" placeholder=""></textarea>',
      `<div id="admission-fields" hidden>
        <h3 style="margin-top:14px">Admission details</h3>
        ${fd('Course, academic programme or professional training','ad-course')}
        ${fd('Admission requirements','ad-requirements',{a:true,p:'Entry qualifications and documents'})}
        ${fd('Fees and funding information','ad-fees')}
        ${fd('Official application link (optional)','ad-link',{t:'url',p:'https://'})}
      </div>
      <label class="lb" for="oh">How to apply</label><textarea id="oh" placeholder=""></textarea>`,
    )
    markup = markup.replace(
      `onclick="if(need(['ot','od','ol','dd']))toast('Submitted for approval')"`,
      'onclick="submitOpportunity()"',
    )
    return markup
  }

  window.toggleAdmissionFields = () => {
    const fields = document.getElementById('admission-fields')
    if (fields) fields.hidden = document.getElementById('oy')?.value !== 'Admission'
  }

  window.submitOpportunity = () => {
    if (!need(['ot', 'od', 'ol', 'dd'])) return
    if (document.getElementById('oy')?.value === 'Admission') {
      if (!need(['ad-course', 'ad-requirements', 'ad-fees'])) return
    }
    toast('Opportunity submitted for Agewell approval')
  }

  V['org-reg'] = () => {
    let markup = originalOrgRegistration()
    markup = markup
      .replaceAll('Register an organisation', 'Register a business or institution')
      .replace(
        'Post internships, SIWES placements and jobs. We check every organisation before it goes live.',
        'Create a profile to promote products and services, attract customers and post opportunities through Agewell’s existing listings.',
      )
      .replace(
        '<option>Government</option></select>',
        '<option>Government</option><option>Individual business</option><option>College or university</option><option>Training institution</option><option>Other organisation</option></select>',
      )
      .replace(
        `onclick="rg('organisation',['b1','b3','b4','b5'])"`,
        'onclick="submitBusinessProfile()"',
      )
      .replace(
        '<button class="btn p" style="margin-top:18px" onclick="submitBusinessProfile()">Submit for verification</button>',
        `${fd('Business or institution description','b7',{a:true,p:'Tell customers and applicants what you offer.'})}${fd('Products or services to promote','b8',{a:true,p:'You can also post opportunities from your existing organisation dashboard.'})}<button class="btn p" style="margin-top:18px" onclick="submitBusinessProfile()">Create profile for verification</button>`,
      )
    return markup
  }

  window.submitBusinessProfile = () => {
    if (!need(['b1', 'b3', 'b4', 'b5', 'b7', 'b8'])) return
    businessProfile = {
      name: document.getElementById('b1').value.trim(),
      description: document.getElementById('b7').value.trim(),
      services: document.getElementById('b8').value.trim(),
    }
    done(
      'Profile submitted for verification',
      'Your business or institution profile is with Agewell for review. Once verified, use the existing organisation dashboard to promote your profile and submit opportunities.',
      '<a class="btn" href="#org">View the organisation dashboard</a>',
    )
  }

  go()
})()
