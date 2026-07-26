// ===== Future Point Student Registration Form =====
// Complete JavaScript with Google Sheets Integration

document.addEventListener('DOMContentLoaded', function () {
    // ===== Configuration =====
    // Google Apps Script Web App URLs. A static website cannot read `.env`,
    // so the public Web App endpoint must be configured here (or injected at build time).
    const GOOGLE_SHEETS_URLS = [
        'https://script.google.com/macros/s/AKfycbwHqKRq-Dz6GfnZi57g6f3RrQDjtlybZCVFWCIPJAy5j1jAOGKj_w-fIIeeXr_Bs-r9/exec'
    ];

    // ===== Subject Data =====
    const subjectsByClass = {
        5: ['English', 'Hindi', 'Mathematics', 'EVS', 'Computer', 'General Knowledge', 'Drawing', 'Physical Education'],
        6: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Sanskrit', 'Computer', 'General Knowledge', 'Drawing', 'Physical Education'],
        7: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Sanskrit', 'Computer', 'General Knowledge', 'Drawing', 'Physical Education'],
        8: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Sanskrit', 'Computer', 'General Knowledge', 'Drawing', 'Physical Education'],
        9: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Sanskrit', 'Computer', 'Information Technology', 'Physical Education'],
        10: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Sanskrit', 'Computer', 'Information Technology', 'Physical Education'],
        11: {
            Science: ['English', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'Physical Education'],
            Commerce: ['English', 'Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'Informatics Practices'],
            Arts: ['English', 'History', 'Political Science', 'Geography', 'Economics', 'Sociology', 'Psychology']
        },
        12: {
            Science: ['English', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'Physical Education'],
            Commerce: ['English', 'Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'Informatics Practices'],
            Arts: ['English', 'History', 'Political Science', 'Geography', 'Economics', 'Sociology', 'Psychology']
        }
    };

    // ===== DOM Elements =====
    const form = document.getElementById('registrationForm');
    const admissionNoField = document.getElementById('admissionNo');
    const admissionDateField = document.getElementById('admissionDate');
    const dobField = document.getElementById('dob');
    const ageField = document.getElementById('age');
    const aadhaarField = document.getElementById('aadhaar');
    const selectClassField = document.getElementById('selectClass');
    const streamSelection = document.getElementById('streamSelection');
    const subjectsContainer = document.getElementById('subjectsContainer');
    const subjectsGrid = document.getElementById('subjectsGrid');
    const classLabel = document.getElementById('classLabel');
    const photoUpload = document.getElementById('photoUpload');
    const photoPreview = document.getElementById('photoPreview');
    const studentPhoto = document.getElementById('studentPhoto');
    const submitBtn = document.getElementById('submitBtn');
    const resetBtn = document.getElementById('resetBtn');
    const successModal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const progressBar = document.getElementById('progressBar');
    const fatherMobile = document.getElementById('fatherMobile');
    const motherMobile = document.getElementById('motherMobile');
    const studentMobile = document.getElementById('studentMobile');
    const whatsappField = document.getElementById('whatsapp');
    const emergencyMobile = document.getElementById('emergencyMobile');
    const pinCodeField = document.getElementById('pinCode');

    // ===== Initialize =====
    generateAdmissionNo();
    setTodayDate();
    createParticles();
    initScrollObserver();

    // ===== Generate Admission Number =====
    function generateAdmissionNo() {
        const year = new Date().getFullYear();
        const random = Math.floor(1000 + Math.random() * 9000);
        admissionNoField.value = `FP-${year}-${random}`;
    }

    // ===== Set Today's Date =====
    function setTodayDate() {
        const today = new Date().toISOString().split('T')[0];
        admissionDateField.value = today;
    }

    // ===== Create Floating Particles =====
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (10 + Math.random() * 20) + 's';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            particlesContainer.appendChild(particle);
        }
    }

    // ===== Scroll Observer for Progress =====
    function initScrollObserver() {
        const sections = document.querySelectorAll('.form-section');
        const steps = document.querySelectorAll('.step');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    const sectionNum = parseInt(sectionId.replace('section', ''));
                    updateProgress(sectionNum);
                }
            });
        }, { threshold: 0.3 });

        sections.forEach(section => observer.observe(section));
    }

    function updateProgress(step) {
        const steps = document.querySelectorAll('.step');
        const percentage = (step / 6) * 100;
        progressBar.style.width = percentage + '%';

        steps.forEach((s, index) => {
            s.classList.remove('active');
            if (index < step - 1) {
                s.classList.add('completed');
            } else if (index === step - 1) {
                s.classList.add('active');
                s.classList.remove('completed');
            } else {
                s.classList.remove('completed');
            }
        });
    }

    // ===== Date of Birth → Age Calculation =====
    dobField.addEventListener('change', function () {
        const dob = new Date(this.value);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const monthDiff = today.getMonth() - dob.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        if (age >= 0 && age < 100) {
            ageField.value = age + ' years';
        } else {
            ageField.value = '';
        }
    });

    // ===== Aadhaar Number Formatting =====
    aadhaarField.addEventListener('input', function () {
        let value = this.value.replace(/\D/g, '');
        if (value.length > 12) value = value.slice(0, 12);
        let formatted = '';
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += ' ';
            formatted += value[i];
        }
        this.value = formatted;
    });

    // ===== Mobile Number Validation =====
    [fatherMobile, motherMobile, studentMobile, whatsappField, emergencyMobile].forEach(field => {
        if (field) {
            field.addEventListener('input', function () {
                this.value = this.value.replace(/\D/g, '').slice(0, 10);
            });
        }
    });

    // ===== PIN Code Validation =====
    pinCodeField.addEventListener('input', function () {
        this.value = this.value.replace(/\D/g, '').slice(0, 6);
    });

    // ===== Class Selection → Subjects =====
    selectClassField.addEventListener('change', function () {
        const selectedClass = parseInt(this.value);
        const streamRadios = document.querySelectorAll('input[name="stream"]');

        // Reset stream selection
        streamRadios.forEach(r => r.checked = false);

        if (selectedClass === 11 || selectedClass === 12) {
            streamSelection.style.display = 'block';
            subjectsContainer.style.display = 'none';
            subjectsGrid.innerHTML = '';
        } else if (selectedClass >= 5 && selectedClass <= 10) {
            streamSelection.style.display = 'none';
            displaySubjects(subjectsByClass[selectedClass], selectedClass);
        } else {
            streamSelection.style.display = 'none';
            subjectsContainer.style.display = 'none';
            subjectsGrid.innerHTML = '';
        }
    });

    // ===== Stream Selection → Subjects =====
    document.querySelectorAll('input[name="stream"]').forEach(radio => {
        radio.addEventListener('change', function () {
            const selectedClass = parseInt(selectClassField.value);
            const stream = this.value;
            if (subjectsByClass[selectedClass] && subjectsByClass[selectedClass][stream]) {
                displaySubjects(subjectsByClass[selectedClass][stream], selectedClass, stream);
            }
        });
    });

    // ===== Display Subjects =====
    function displaySubjects(subjects, classNum, stream) {
        subjectsGrid.innerHTML = '';
        subjectsContainer.style.display = 'block';
        classLabel.textContent = stream ? `Class ${classNum} (${stream})` : `Class ${classNum}`;

        subjects.forEach(subject => {
            const chip = document.createElement('label');
            chip.className = 'subject-chip';
            chip.innerHTML = `
                <input type="checkbox" name="subjects" value="${subject}" checked>
                <span>${subject}</span>
            `;
            chip.querySelector('input').addEventListener('change', function () {
                chip.classList.toggle('checked', this.checked);
            });
            chip.classList.add('checked');
            subjectsGrid.appendChild(chip);
        });

        // Animate in
        subjectsContainer.style.animation = 'fadeInUp 0.4s ease forwards';
    }

    // ===== Photo Upload =====
    photoPreview.addEventListener('click', () => studentPhoto.click());

    studentPhoto.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                showToast('Photo size should be less than 5MB', 'warning');
                return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
                photoPreview.innerHTML = `<img src="${e.target.result}" alt="Student Photo">`;
            };
            reader.readAsDataURL(file);
        }
    });

    // ===== Form Submission =====
    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        if (!validateForm()) return;

        // Show loading
        loadingOverlay.classList.add('show');

        // Collect form data
        const formData = collectFormData();

        try {
            // Send to ALL Google Sheets simultaneously
            if (!GOOGLE_SHEETS_URLS.length || GOOGLE_SHEETS_URLS.some(url => url.includes('YOUR_SCRIPT_ID'))) {
                throw new Error('Google Sheets URL is not configured');
            }

            const results = await Promise.allSettled(GOOGLE_SHEETS_URLS.map(url =>
                fetch(url, {
                    method: 'POST',
                    mode: 'no-cors',
                    body: JSON.stringify(formData)
                })
            ));

            const failedSubmissions = results.filter(result => result.status === 'rejected');
            if (failedSubmissions.length) {
                throw new Error(`${failedSubmissions.length} submission(s) could not be sent`);
            }

            // `no-cors` keeps the request compatible with Apps Script, but the browser
            // cannot read its response. A fulfilled request means it was sent.
            loadingOverlay.classList.remove('show');
            showSuccessModal(formData.admissionNo);
            showToast('Registration sent to Google Sheets successfully!', 'success');

        } catch (error) {
            loadingOverlay.classList.remove('show');
            showToast('Submission failed. Please try again.', 'error');
            console.error('Submission error:', error);
        }
    });

    // ===== Collect Form Data =====
    function collectFormData() {
        const selectedSubjects = [];
        document.querySelectorAll('input[name="subjects"]:checked').forEach(cb => {
            selectedSubjects.push(cb.value);
        });

        const streamRadio = document.querySelector('input[name="stream"]:checked');

        return {
            admissionNo: admissionNoField.value,
            admissionDate: admissionDateField.value,
            studentName: document.getElementById('studentName').value,
            gender: document.getElementById('gender').value,
            dob: dobField.value,
            age: ageField.value,
            aadhaar: aadhaarField.value,
            class: selectClassField.value,
            section: document.getElementById('selectSection').value,
            schoolTiming: document.getElementById('schoolTiming').value,
            stream: streamRadio ? streamRadio.value : 'N/A',
            subjects: selectedSubjects.join(', '),
            fatherName: document.getElementById('fatherName').value,
            fatherOccupation: document.getElementById('fatherOccupation').value,
            fatherMobile: fatherMobile.value,
            motherName: document.getElementById('motherName').value,
            motherMobile: motherMobile.value,
            village: document.getElementById('village').value,
            district: document.getElementById('district').value,
            state: document.getElementById('state').value,
            pinCode: pinCodeField.value,
            fullAddress: document.getElementById('fullAddress').value,
            studentMobile: studentMobile.value,
            whatsapp: whatsappField.value,
            email: document.getElementById('email').value,
            emergencyMobile: emergencyMobile.value,
            timestamp: new Date().toLocaleString()
        };
    }

    // ===== Form Validation =====
    function validateForm() {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');

        // Remove previous error states
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

        requiredFields.forEach(field => {
            if (!field.value || (field.type === 'checkbox' && !field.checked)) {
                field.classList.add('error');
                isValid = false;
            }
        });

        // Validate mobile numbers
        if (fatherMobile.value && fatherMobile.value.length !== 10) {
            fatherMobile.classList.add('error');
            isValid = false;
        }

        if (emergencyMobile.value && emergencyMobile.value.length !== 10) {
            emergencyMobile.classList.add('error');
            isValid = false;
        }

        // Validate PIN code
        if (pinCodeField.value && pinCodeField.value.length !== 6) {
            pinCodeField.classList.add('error');
            isValid = false;
        }

        // Class 11 and 12 require a stream before subjects can be selected.
        const selectedClass = Number(selectClassField.value);
        if ((selectedClass === 11 || selectedClass === 12) && !document.querySelector('input[name="stream"]:checked')) {
            streamSelection.classList.add('error');
            isValid = false;
        } else {
            streamSelection.classList.remove('error');
        }

        // Validate email if provided
        const email = document.getElementById('email');
        if (email.value && !isValidEmail(email.value)) {
            email.classList.add('error');
            isValid = false;
        }

        if (!isValid) {
            showToast('Please fill all required fields correctly', 'error');
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }

        return isValid;
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // ===== Success Modal =====
    function showSuccessModal(admissionNo) {
        document.getElementById('modalAdmissionInfo').textContent = `Admission No: ${admissionNo}`;
        successModal.classList.add('show');
        createConfetti();
    }

    closeModal.addEventListener('click', function () {
        successModal.classList.remove('show');
        resetForm();
    });

    // ===== Confetti Effect =====
    function createConfetti() {
        const confettiContainer = document.getElementById('confetti');
        confettiContainer.innerHTML = '';
        const colors = ['#00d4ff', '#ff6b9d', '#7c3aed', '#10b981', '#f59e0b', '#ef4444'];

        for (let i = 0; i < 50; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = (Math.random() * 300 - 150) + 'px';
            piece.style.top = (Math.random() * -50) + 'px';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = (Math.random() * 0.5) + 's';
            piece.style.animationDuration = (2 + Math.random() * 2) + 's';
            confettiContainer.appendChild(piece);
        }
    }

    // ===== Reset Form =====
    resetBtn.addEventListener('click', function () {
        if (confirm('Are you sure you want to reset the form? All data will be lost.')) {
            resetForm();
            showToast('Form has been reset', 'warning');
        }
    });

    function resetForm() {
        form.reset();
        generateAdmissionNo();
        setTodayDate();
        ageField.value = '';
        streamSelection.style.display = 'none';
        subjectsContainer.style.display = 'none';
        subjectsGrid.innerHTML = '';
        photoPreview.innerHTML = `
            <i class="fas fa-cloud-upload-alt"></i>
            <span>Click to upload</span>
        `;
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ===== Toast Notification =====
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle' };
        toast.innerHTML = `<i class="fas ${icons[type]}"></i> ${message}`;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ===== Input Focus Effects =====
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('focus', function () {
            this.closest('.form-group')?.classList.add('focused');
        });
        field.addEventListener('blur', function () {
            this.closest('.form-group')?.classList.remove('focused');
            if (this.value) {
                this.classList.remove('error');
            }
        });
    });
});
