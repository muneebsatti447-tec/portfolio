document.addEventListener('DOMContentLoaded', () => {

    // --- 1. State & localStorage Integration ---
    let activeProjects = [];
    const defaultProjects = typeof projectData !== 'undefined' ? projectData : [];

    // Load customizer variables
    let profileName = localStorage.getItem('muneeb_profile_name') || "Muhammad Muneeb";
    let profileBio = localStorage.getItem('muneeb_profile_bio') || "A professional developer specializing in delivering high-performance Apps, interactive Web Experiences, and algorithmic Trading Bots. Let's turn your vision into reality.";
    let profileTitles = localStorage.getItem('muneeb_profile_titles') ? JSON.parse(localStorage.getItem('muneeb_profile_titles')) : ["Web Applications", "Mobile Apps", "Trading Bots"];
    let profilePic = localStorage.getItem('muneeb_profile_pic') || "";
    let uniPic = localStorage.getItem('muneeb_uni_pic') || "";

    try {
        const storedProjects = localStorage.getItem('muneeb_projects');
        activeProjects = storedProjects ? JSON.parse(storedProjects) : defaultProjects;
    } catch (e) {
        console.error("Local storage projects corrupt; loading defaults.", e);
        activeProjects = defaultProjects;
    }

    // Sync static DOM texts with loaded state
    const domName = document.querySelector('.name-title');
    const domBio = document.querySelector('.hero-desc');
    const domProfileImg = document.getElementById('profile-img');
    const domUniImg = document.getElementById('university-img');

    if (domName) domName.textContent = profileName;
    if (domBio) domBio.textContent = profileBio;
    if (domProfileImg && profilePic) {
        domProfileImg.src = profilePic;
    }
    if (domUniImg && uniPic) {
        domUniImg.src = uniPic;
    }

    // Match inputs in Customizer Panel
    const inputName = document.getElementById('cust-name');
    const inputBio = document.getElementById('cust-bio');
    const inputTitles = document.getElementById('cust-titles');

    if (inputName) inputName.value = profileName;
    if (inputBio) inputBio.value = profileBio;
    if (inputTitles) inputTitles.value = profileTitles.join(', ');

    // --- 2. Cursor Animation ---
    const cursor = document.querySelector('.cursor-blob');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }

    // --- 3. Navbar Scroll Active State ---
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Dynamic active class on scroll
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        let currentSec = 'home';

        sections.forEach(sec => {
            const secTop = sec.offsetTop - 180;
            if (window.scrollY >= secTop) {
                currentSec = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSec}`) {
                link.classList.add('active');
            }
        });
    });

    // --- 4. Typewriter Effect ---
    let currWordIndex = 0;
    let currCharIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter');

    function typeEffect() {
        if (!typewriterElement) return;
        const currentWord = profileTitles[currWordIndex] || "Applications";

        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, currCharIndex - 1);
            currCharIndex--;
        } else {
            typewriterElement.textContent = currentWord.substring(0, currCharIndex + 1);
            currCharIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && currCharIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && currCharIndex === 0) {
            isDeleting = false;
            currWordIndex = (currWordIndex + 1) % profileTitles.length;
            typeSpeed = 500; // Pause before typing new word
        }

        setTimeout(typeEffect, typeSpeed);
    }
    if (typewriterElement) typeEffect();


    // --- 5. Render Projects dynamically ---
    const projectContainer = document.getElementById('project-container');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function createProjectCard(project) {
        const coverPic = (project.images && project.images.length > 0) ? project.images[0] : 'https://via.placeholder.com/600x400';
        const sliderDots = (project.images && project.images.length > 1)
            ? `<div class="card-slider-dots">${project.images.map((img, i) => `<span class="card-slider-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}</div>`
            : '';
        const sliderArrows = (project.images && project.images.length > 1)
            ? `<button class="card-slider-arrow left" onclick="event.stopPropagation(); window.navigateCardSlide(${project.id}, -1)"><i class="fas fa-chevron-left"></i></button>
               <button class="card-slider-arrow right" onclick="event.stopPropagation(); window.navigateCardSlide(${project.id}, 1)"><i class="fas fa-chevron-right"></i></button>`
            : '';

        return `
            <div class="project-card" data-id="${project.id}" data-category="${project.category}" onclick="window.openProjectDetails(${project.id})">
                <div class="project-img-wrapper" id="card-wrapper-${project.id}">
                    <img src="${coverPic}" alt="${project.title}" class="project-img" data-index="0"
                         onerror="this.onerror=null; this.src='https://via.placeholder.com/600x400/131b2f/00f5a0?text='+encodeURIComponent('${project.title}');">
                    ${sliderArrows}
                    ${sliderDots}
                </div>
                <div class="project-content">
                    <span class="project-category">${project.category === 'bot' ? 'Trading Bot' : project.category === 'app' ? 'App Development' : 'Web Development'}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description.length > 115 ? project.description.substring(0, 112) + '...' : project.description}</p>
                    <div class="project-links" onclick="event.stopPropagation();">
                        
                        <a href="${project.githubUrl || '#'}" target="_blank"><i class="fab fa-github"></i> Code</a>
                    </div>
                </div>
            </div>
        `;
    }

    // Navigate project card slider
    window.navigateCardSlide = (projectId, direction) => {
        const proj = activeProjects.find(p => p.id === projectId);
        if (!proj || !proj.images || proj.images.length <= 1) return;

        const cardImg = document.querySelector(`.project-card[data-id="${projectId}"] .project-img`);
        if (!cardImg) return;

        let currentIndex = parseInt(cardImg.getAttribute('data-index') || '0');
        let nextIndex = (currentIndex + direction + proj.images.length) % proj.images.length;

        cardImg.src = proj.images[nextIndex];
        cardImg.setAttribute('data-index', nextIndex);

        // Update dot indicator
        const dots = document.querySelectorAll(`.project-card[data-id="${projectId}"] .card-slider-dot`);
        dots.forEach((dot, idx) => {
            if (idx === nextIndex) dot.classList.add('active');
            else dot.classList.remove('active');
        });
    };

    function renderProjects(filter = 'all') {
        if (!projectContainer) return;
        projectContainer.innerHTML = '';

        const filtered = activeProjects.filter(p => filter === 'all' || p.category === filter);

        if (filtered.length === 0) {
            projectContainer.innerHTML = '<p style="color:var(--text-muted); grid-column:1/-1; text-align:center; padding: 40px 0;">No projects found. Use the Customizer Panel to add your first project.</p>';
            return;
        }

        filtered.forEach(p => {
            projectContainer.innerHTML += createProjectCard(p);
        });

        // Initialize Tilt on dynamically rendered cards
        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(document.querySelectorAll(".project-card"), {
                max: 8,
                speed: 400,
                glare: true,
                "max-glare": 0.15,
                scale: 1.01
            });
        }
    }

    renderProjects();

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.getAttribute('data-filter'));
        });
    });


    // --- 6. Customizer Panels logic ---
    const panel = document.getElementById('customizer-panel');
    const gearBtn = document.getElementById('customizer-trigger');
    const closeBtn = document.getElementById('customizer-close');

    // Toggle panels
    if (gearBtn && panel) {
        gearBtn.addEventListener('click', () => panel.classList.toggle('open'));
    }
    if (closeBtn && panel) {
        closeBtn.addEventListener('click', () => panel.classList.remove('open'));
    }

    // Success Toast Notification
    const toast = document.getElementById('custom-alert');
    const toastMsg = document.getElementById('custom-alert-msg');
    function showToast(message) {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // Profile customizations save hooks
    if (inputName) {
        inputName.addEventListener('input', (e) => {
            domName.textContent = e.target.value;
            localStorage.setItem('muneeb_profile_name', e.target.value);
        });
    }
    if (inputBio) {
        inputBio.addEventListener('input', (e) => {
            domBio.textContent = e.target.value;
            localStorage.setItem('muneeb_profile_bio', e.target.value);
        });
    }
    if (inputTitles) {
        inputTitles.addEventListener('change', (e) => {
            const arr = e.target.value.split(',').map(s => s.trim()).filter(s => s.length > 0);
            if (arr.length > 0) {
                profileTitles = arr;
                localStorage.setItem('muneeb_profile_titles', JSON.stringify(arr));
                currWordIndex = 0;
                currCharIndex = 0;
            }
        });
    }

    // Profile Click changes & Panel Upload
    const profileFileInput = document.getElementById('hero-profile-input');
    const profileFileCustInput = document.getElementById('cust-profile-pic');
    const profileImgTrigger = document.getElementById('hero-profile-trigger');

    if (profileImgTrigger && profileFileInput) {
        profileImgTrigger.addEventListener('click', () => profileFileInput.click());
    }

    function processProfilePicSelection(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (e) {
            const base64Url = e.target.result;
            profilePic = base64Url;
            if (domProfileImg) domProfileImg.src = base64Url;
            localStorage.setItem('muneeb_profile_pic', base64Url);
            showToast("Profile image updated smoothly! Refresh to verify save.");
        };
        reader.readAsDataURL(file);
    }

    if (profileFileInput) {
        profileFileInput.addEventListener('change', (e) => processProfilePicSelection(e.target.files[0]));
    }
    if (profileFileCustInput) {
        profileFileCustInput.addEventListener('change', (e) => processProfilePicSelection(e.target.files[0]));
    }

    // University Picture Click Uploader Logic
    const uniFileInput = document.getElementById('university-img-input');
    const uniImgTrigger = document.getElementById('university-img-trigger');

    if (uniImgTrigger && uniFileInput) {
        uniImgTrigger.addEventListener('click', () => uniFileInput.click());
    }

    if (uniFileInput) {
        uniFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (evt) {
                const base64Url = evt.target.result;
                if (domUniImg) domUniImg.src = base64Url;
                localStorage.setItem('muneeb_uni_pic', base64Url);
                showToast("University picture updated locally! Refresh page to verify.");
            };
            reader.readAsDataURL(file);
        });
    }


    // --- 7. Project Modal Details Lightbox & Slider ---
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalSlidesContainer = document.getElementById('modal-slides-container');
    const modalDots = document.getElementById('modal-slider-dots');
    const modalTag = document.getElementById('modal-project-tag');
    const modalTitle = document.getElementById('modal-project-title');
    const modalDesc = document.getElementById('modal-project-desc');
    /*const modalLinkDemo = document.getElementById('modal-link-demo');*/
    const modalLinkCode = document.getElementById('modal-link-code');
    const modalBtnEdit = document.getElementById('modal-btn-edit');
    const modalBtnDelete = document.getElementById('modal-btn-delete');
    const modalArrowLeft = document.getElementById('modal-arrow-left');
    const modalArrowRight = document.getElementById('modal-arrow-right');

    let modalActiveProjectIndex = 0;

    window.openProjectDetails = (projectId) => {
        const proj = activeProjects.find(p => p.id === projectId);
        if (!proj || !modal) return;

        modalActiveProjectIndex = projectId;
        modalTag.textContent = proj.category === 'bot' ? 'Trading Bot' : proj.category === 'app' ? 'App Development' : 'Web Development';
        modalTitle.textContent = proj.title;
        modalDesc.textContent = proj.description;
        
        modalLinkCode.href = proj.githubUrl || '#';

        // Prepare Slides
        const imagesList = (proj.images && proj.images.length > 0) ? proj.images : ['https://via.placeholder.com/600x400'];
        modalSlidesContainer.innerHTML = imagesList.map((img, i) => `
            <img src="${img}" alt="${proj.title}" class="modal-slide ${i === 0 ? 'active' : ''}" data-idx="${i}"
                 onerror="this.onerror=null; this.src='https://via.placeholder.com/800x400/131b2f/00f5a0?text=Project+Slide';">
        `).join('');

        // Prepare slider dots
        if (imagesList.length > 1) {
            modalDots.innerHTML = imagesList.map((img, i) => `<span class="card-slider-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></span>`).join('');
            modalArrowLeft.style.display = 'flex';
            modalArrowRight.style.display = 'flex';
        } else {
            modalDots.innerHTML = '';
            modalArrowLeft.style.display = 'none';
            modalArrowRight.style.display = 'none';
        }

        modal.classList.add('open');
    };

    const advanceModalSlide = (step) => {
        const proj = activeProjects.find(p => p.id === modalActiveProjectIndex);
        if (!proj || !proj.images || proj.images.length <= 1) return;

        const slides = modalSlidesContainer.querySelectorAll('.modal-slide');
        let currentActive = 0;
        slides.forEach((slide, i) => {
            if (slide.classList.contains('active')) {
                currentActive = i;
                slide.classList.remove('active');
            }
        });

        let nextIdx = (currentActive + step + proj.images.length) % proj.images.length;
        slides[nextIdx].classList.add('active');

        // Update dots
        const dots = modalDots.querySelectorAll('.card-slider-dot');
        dots.forEach((dot, idx) => {
            if (idx === nextIdx) dot.classList.add('active');
            else dot.classList.remove('active');
        });
    };

    if (modalArrowLeft) modalArrowLeft.addEventListener('click', () => advanceModalSlide(-1));
    if (modalArrowRight) modalArrowRight.addEventListener('click', () => advanceModalSlide(1));

    if (modalClose) {
        modalClose.addEventListener('click', () => modal.classList.remove('open'));
    }
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('open');
        });

    }
    const modalSlider = document.getElementById("modal-slides-container");

if (modalSlider) {
    modalSlider.onclick = function (e) {

        const rect = modalSlider.getBoundingClientRect();
        const clickX = e.clientX - rect.left;

        if (clickX < rect.width / 2) {
            // Left side → Previous Image
            advanceModalSlide(-1);
        } else {
            // Right side → Next Image
            advanceModalSlide(1);
        }
    };
}

    // Edit project helper (pops from details modal into panel forms)
    if (modalBtnEdit) {
        modalBtnEdit.addEventListener('click', () => {
            const proj = activeProjects.find(p => p.id === modalActiveProjectIndex);
            if (!proj) return;

            document.getElementById('project-form-title').textContent = "Edit Project Settings";
            document.getElementById('cust-proj-id').value = proj.id;
            document.getElementById('cust-proj-title').value = proj.title;
            document.getElementById('cust-proj-cat').value = proj.category;
            document.getElementById('cust-proj-desc').value = proj.description;
            document.getElementById('cust-proj-images').value = (proj.images || []).join('\n');
            document.getElementById('cust-proj-live').value = proj.liveUrl || '';
            document.getElementById('cust-proj-code').value = proj.githubUrl || '';

            document.getElementById('btn-reset-project-form').style.display = 'block';
            modal.classList.remove('open');
            panel.classList.add('open');
            document.getElementById('cust-proj-title').focus();
        });
    }

    // Delete Project triggered from Modal details view
    if (modalBtnDelete) {
        modalBtnDelete.addEventListener('click', () => {
            if (confirm("Are you sure you want to delete this project?")) {
                activeProjects = activeProjects.filter(p => p.id !== modalActiveProjectIndex);
                localStorage.setItem('muneeb_projects', JSON.stringify(activeProjects));
                modal.classList.remove('open');
                renderProjects();
                showToast("Project deleted successfully.");
            }
        });
    }


    // --- 8. Customizer Manage project edits ---
    const btnSaveProject = document.getElementById('btn-save-project');
    const uploadProjPicInput = document.getElementById('cust-proj-pic-upload');
    const btnResetProjectForm = document.getElementById('btn-reset-project-form');

    let newlyUploadedProjectImageBase64 = "";

    if (uploadProjPicInput) {
        uploadProjPicInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (evt) {
                newlyUploadedProjectImageBase64 = evt.target.result;
                const imagesTextarea = document.getElementById('cust-proj-images');
                if (imagesTextarea) {
                    if (imagesTextarea.value.trim().length > 0) {
                        imagesTextarea.value += '\n' + newlyUploadedProjectImageBase64;
                    } else {
                        imagesTextarea.value = newlyUploadedProjectImageBase64;
                    }
                }
                showToast("Picture loaded! Save project to commit files.");
            };
            reader.readAsDataURL(file);
        });
    }

    function resetProjectForm() {
        document.getElementById('project-form-title').textContent = "Add New Project";
        document.getElementById('cust-proj-id').value = "";
        document.getElementById('cust-proj-title').value = "";
        document.getElementById('cust-proj-cat').value = "web";
        document.getElementById('cust-proj-desc').value = "";
        document.getElementById('cust-proj-images').value = "";
        document.getElementById('cust-proj-live').value = "";
        document.getElementById('cust-proj-code').value = "";
        newlyUploadedProjectImageBase64 = "";
        if (uploadProjPicInput) uploadProjPicInput.value = "";
        if (btnResetProjectForm) btnResetProjectForm.style.display = 'none';
    }

    if (btnResetProjectForm) {
        btnResetProjectForm.addEventListener('click', resetProjectForm);
    }

    if (btnSaveProject) {
        btnSaveProject.addEventListener('click', () => {
            const idVal = document.getElementById('cust-proj-id').value;
            const titleVal = document.getElementById('cust-proj-title').value.trim();
            const catVal = document.getElementById('cust-proj-cat').value;
            const descVal = document.getElementById('cust-proj-desc').value.trim();
            const rawImages = document.getElementById('cust-proj-images').value;
            const liveVal = document.getElementById('cust-proj-live').value.trim();
            const codeVal = document.getElementById('cust-proj-code').value.trim();

            if (!titleVal || !descVal) {
                alert("Please add a title and description before saving the project!");
                return;
            }

            // Split image urls by newline
            const imagePathsArr = rawImages.split('\n').map(s => s.trim()).filter(s => s.length > 0);

            if (idVal) {
                // Edit existing
                const existingIdx = activeProjects.findIndex(p => p.id === parseInt(idVal));
                if (existingIdx !== -1) {
                    activeProjects[existingIdx].title = titleVal;
                    activeProjects[existingIdx].category = catVal;
                    activeProjects[existingIdx].description = descVal;
                    activeProjects[existingIdx].images = imagePathsArr.length > 0 ? imagePathsArr : ['https://via.placeholder.com/600x400'];
                    activeProjects[existingIdx].liveUrl = liveVal;
                    activeProjects[existingIdx].githubUrl = codeVal;
                    showToast("Project settings updated successfully!");
                }
            } else {
                // Add new
                const maxId = activeProjects.reduce((acc, curr) => curr.id > acc ? curr.id : acc, 0);
                const nextProj = {
                    id: maxId + 1,
                    title: titleVal,
                    category: catVal,
                    description: descVal,
                    images: imagePathsArr.length > 0 ? imagePathsArr : ['https://via.placeholder.com/600x400'],
                    liveUrl: liveVal,
                    githubUrl: codeVal
                };
                activeProjects.push(nextProj);
                showToast("Added new project successfully!");
            }

            localStorage.setItem('muneeb_projects', JSON.stringify(activeProjects));
            resetProjectForm();
            renderProjects();
        });
    }

    // --- 9. Clean Reset All Data & Exporter ---
    const btnResetAll = document.getElementById('btn-reset-all');
    const btnExportConfig = document.getElementById('btn-export-config');

    if (btnResetAll) {
        btnResetAll.addEventListener('click', () => {
            if (confirm("Are you sure you want to restore all defaults? This will erase custom uploads and settings.")) {
                localStorage.removeItem('muneeb_profile_name');
                localStorage.removeItem('muneeb_profile_bio');
                localStorage.removeItem('muneeb_profile_titles');
                localStorage.removeItem('muneeb_profile_pic');
                localStorage.removeItem('muneeb_uni_pic');
                localStorage.removeItem('muneeb_projects');
                showToast("Erasing persistent custom records...");
                setTimeout(() => window.location.reload(), 800);
            }
        });
    }

    if (btnExportConfig) {
        btnExportConfig.addEventListener('click', () => {
            // Clean local project copy from base64 blocks if they want minimal config, or keep it.
            // Let's create an export formatted template:
            const exportData = activeProjects.map(p => {
                return {
                    id: p.id,
                    title: p.title,
                    description: p.description,
                    images: p.images.map(img => img.startsWith('data:') ? 'assets/your-uploaded-image.png' : img),
                    category: p.category,
                    liveUrl: p.liveUrl,
                    githubUrl: p.githubUrl
                };
            });

            const templateContent = `/**
 * Muhammad Muneeb - Portfolio Data Configuration (Exported)
 * Copy-paste this complete block into js/project_data.js to make updates permanent on disk.
 */

const projectData = ${JSON.stringify(exportData, null, 4)};`;

            // Open window for copy
            const textarea = document.createElement('textarea');
            textarea.value = templateContent;
            document.body.appendChild(textarea);
            textarea.select();

            try {
                document.execCommand('copy');
                alert("The JS configuration array has been copied to your clipboard successfully!\n\nYou can now open `js/project_data.js` and paste this directly to save your changes on disk.");
            } catch (err) {
                console.error("ExecCopy failed, showing modal instead", err);
                alert("Configuration details exported. Check browser console logs (F12) to copy manual code block!");
                console.log(templateContent);
            }
            document.body.removeChild(textarea);
        });
    }

    // --- 10. Slide animations static triggers ---
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".skill-card, .about-text, .profile-img-container, .contact-box"), {
            max: 8,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            scale: 1.01
        });
    }

});
