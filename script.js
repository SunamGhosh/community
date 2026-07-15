// Script for Top Navbar Mobile Menu
function toggleMobileMenu() {
    var x = document.getElementById("mobileMenu");
    if (x.className.indexOf("w3-show") == -1) {
        x.className += " w3-show";
    } else { 
        x.className = x.className.replace(" w3-show", "");
    }
}

// Sidebar functions for dashboard
function w3_open() {
    document.getElementById("mySidebar").style.display = "block";
    document.getElementById("myOverlay").style.display = "block";
}
 
function w3_close() {
    document.getElementById("mySidebar").style.display = "none";
    var overlay = document.getElementById("myOverlay");
    if(overlay) overlay.style.display = "none";
}

// Form Submission Simulation for Business Registration
var regForm = document.getElementById('registerForm');
if(regForm) {
    regForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent actual form submission
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show a loading state
        submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin w3-margin-right"></i>Processing...';
        submitBtn.disabled = true;

        // Simulate an API call with setTimeout
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            const statusDiv = document.getElementById('formStatus');
            statusDiv.className = 'w3-panel w3-margin-top w3-padding w3-round w3-animate-opacity';
            statusDiv.style.backgroundColor = '#dcfce7';
            statusDiv.style.color = '#166534';
            statusDiv.innerHTML = '<p><b>Success!</b> Your application has been submitted.</p>';
            statusDiv.classList.remove('w3-hide');
            
            this.reset();
            
            setTimeout(() => {
                statusDiv.classList.add('w3-hide');
            }, 5000);
        }, 1500); 
    });
}

// Tab switching logic for How it Works section
function openTab(evt, tabName) {
  var i, x, tablinks;
  x = document.getElementsByClassName("tab-content");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablink");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" tab-active", "");
  }
  var tab = document.getElementById(tabName);
  if (tab) tab.style.display = "block";
  evt.currentTarget.className += " tab-active";
}

// Logic for professionals.html
function filterProfessionals() {
    var category = document.getElementById("categoryFilter");
    if (!category) return;
    category = category.value;
    var cards = document.getElementsByClassName("pro-card");
    
    for (var i = 0; i < cards.length; i++) {
        if (category === "all" || cards[i].className.indexOf(category) > -1) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// Modal Logic for Request Quote
function openQuoteModal(proName) {
    var modalProName = document.getElementById('modalProName');
    if(modalProName) modalProName.innerText = proName;
    
    var quoteModal = document.getElementById('quoteModal');
    if(quoteModal) quoteModal.style.display = 'block';
}

function closeQuoteModal() {
    var quoteModal = document.getElementById('quoteModal');
    if(quoteModal) quoteModal.style.display = 'none';
}

// Quote Form Submission Simulation
var quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var submitBtn = this.querySelector('button[type="submit"]');
        var originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin w3-margin-right"></i>Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            const statusDiv = document.getElementById('quoteStatus');
            statusDiv.className = 'w3-panel w3-margin-top w3-padding w3-round w3-animate-opacity';
            statusDiv.style.backgroundColor = '#dcfce7';
            statusDiv.style.color = '#166534';
            var pName = document.getElementById('modalProName') ? document.getElementById('modalProName').innerText : 'the professional';
            statusDiv.innerHTML = '<p><b>Success!</b> Quote request sent to ' + pName + '.</p>';
            statusDiv.classList.remove('w3-hide');
            
            this.reset();
            
            setTimeout(() => {
                statusDiv.classList.add('w3-hide');
                closeQuoteModal();
            }, 3000);
        }, 1500);
    });
}

// Logic for Business Dashboard Leads
function handleLead(leadId, action) {
    var leadRow = document.getElementById(leadId);
    if (!leadRow) return;
    
    var actionCell = leadRow.cells[3]; // The 4th column is Actions
    
    if (action === 'accepted') {
        actionCell.innerHTML = '<span class="status-badge status-accepted">Accepted</span>';
        alert('You have accepted the lead! The customer will be notified.');
    } else if (action === 'declined') {
        actionCell.innerHTML = '<span class="status-badge status-declined">Declined</span>';
    }
}
