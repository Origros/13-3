
const STORAGE_KEY = 'formDraft';

function saveDraft() {

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    const formData = {
        name: name,
        email: email
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    
    console.log('💾 הטיוטה נשמרה:', formData);
 
    updateStatus();

    showQuickNotification('💾 נשמר');
}
function loadDraft() {

    const savedData = sessionStorage.getItem(STORAGE_KEY);
    
    if (savedData) {

        const formData = JSON.parse(savedData);
        
        console.log('📂 נטענה טיוטה:', formData);

        document.getElementById('name').value = formData.name || '';
        document.getElementById('email').value = formData.email || '';

        updateStatus();
        
        showNotification('📂 הטיוטה נטענה בהצלחה!', 'info');
    } else {
        console.log('ℹ️ אין טיוטה שמורה');
        updateStatus();
        showNotification('👋 ברוך הבא! התחל למלא את הטופס', 'info');
    }
}

function resetDraft() {

    const savedData = sessionStorage.getItem(STORAGE_KEY);
    
    if (!savedData) {
        showNotification('ℹ️ אין טיוטה לאיפוס', 'error');
        return;
    }

    if (confirm('❓ האם אתה בטוח שברצונך לאפס את הטיוטה?')) {

        sessionStorage.removeItem(STORAGE_KEY);
        
        console.log('🗑️ הטיוטה נמחקה');

        document.getElementById('name').value = '';
        document.getElementById('email').value = '';

        updateStatus();

        showNotification('🗑️ הטיוטה אופסה בהצלחה!');

        document.querySelector('.form-container').classList.add('shake');
        setTimeout(() => {
            document.querySelector('.form-container').classList.remove('shake');
        }, 500);
    }
}

function updateStatus() {
    const savedData = sessionStorage.getItem(STORAGE_KEY);
    
    const statusValue = document.getElementById('statusValue');
    const savedName = document.getElementById('savedName');
    const savedEmail = document.getElementById('savedEmail');
    
    if (savedData) {
        const formData = JSON.parse(savedData);
 
        statusValue.textContent = '✅ נשמר';
        statusValue.className = 'status-value saved';

        savedName.textContent = formData.name || '-';
        savedName.className = formData.name ? 'status-value saved' : 'status-value empty';
 
        savedEmail.textContent = formData.email || '-';
        savedEmail.className = formData.email ? 'status-value saved' : 'status-value empty';
    } else {
 
        statusValue.textContent = '❌ לא נשמר';
        statusValue.className = 'status-value empty';
        
        savedName.textContent = '-';
        savedName.className = 'status-value empty';
        
        savedEmail.textContent = '-';
        savedEmail.className = 'status-value empty';
    }
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification ' + type;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function showQuickNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.padding = '10px 20px';
    notification.style.fontSize = '0.9em';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.2s ease-out';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 200);
    }, 1000);
}

function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
        showNotification('⚠️ אנא מלא את כל השדות!', 'error');
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showNotification('⚠️ כתובת האימייל אינה תקינה!', 'error');
        return;
    }

    showNotification(`✅ הטופס נשלח בהצלחה!\nשם: ${name}\nאימייל: ${email}`);

    document.querySelector('.form-container').classList.add('pulse');
    setTimeout(() => {
        document.querySelector('.form-container').classList.remove('pulse');
    }, 500);

    sessionStorage.removeItem(STORAGE_KEY);

    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    
    updateStatus();
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 המערכת נטענה!');
    console.log('📍 מפתח אחסון:', STORAGE_KEY);

    loadDraft();

    document.getElementById('myForm').addEventListener('submit', handleSubmit);
    
    document.getElementById('name').focus();
});
