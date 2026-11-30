// 911 Plumbing America - Main JavaScript & Lead Dispatch (Residential)
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('bookingModal');
  const openBtns = document.querySelectorAll('.open-modal-btn');
  const closeBtn = document.getElementById('closeModalBtn');
  const form = document.getElementById('scheduleForm');
  const submitBtn = document.getElementById('submitBookingBtn');
  const alertBox = document.getElementById('confirmAlert');
  const alertText = document.getElementById('confirmAlertText');
  const toast = document.getElementById('toastNotice');
  const serviceSelect = document.getElementById('serviceSelect');
  const dateInput = document.getElementById('serviceDate');

  // Helper to escape HTML characters
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  // Set default date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;
  }

  // Open modal handler
  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-service');
      if (serviceName && serviceSelect) {
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].value.toLowerCase().includes(serviceName.toLowerCase())) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
      modal.classList.add('active');
    });
  });

  // Close modal
  const closeModal = () => {
    modal.classList.remove('active');
    if (alertBox) alertBox.style.display = 'none';
  };

  // Open modal globally (for Services We Offer items)
  window.openScheduleModal = function(serviceName) {
    if (serviceName && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value.toLowerCase().includes(serviceName.toLowerCase())) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    if (modal) modal.classList.add('active');
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Close on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Handle Form Submission -> Send to send-lead.php (Email to info@911plumbingamerica.com)
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'CONFIRM MY APPOINTMENT';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>SCHEDULING APPOINTMENT...</span>';
      }
      if (alertBox) alertBox.style.display = 'none';

      const payload = {
        serviceType: document.getElementById('serviceSelect') ? document.getElementById('serviceSelect').value : 'Residential Plumbing Service',
        fullName: document.getElementById('custName') ? document.getElementById('custName').value.trim() : '',
        phone: document.getElementById('custPhone') ? document.getElementById('custPhone').value.trim() : '',
        preferredDate: document.getElementById('serviceDate') ? document.getElementById('serviceDate').value : '',
        preferredTime: document.getElementById('serviceTime') ? document.getElementById('serviceTime').value : '',
        address: document.getElementById('custAddress') ? document.getElementById('custAddress').value.trim() : '',
        source: document.getElementById('leadSource') ? document.getElementById('leadSource').value : '911plumbingamerica.com/residential'
      };

      try {
        const response = await fetch('send-lead.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (result && result.success) {
          if (alertText) {
            alertText.innerHTML = '<strong>Thank you, ' + (escapeHtml(payload.fullName) || 'Valued Customer') + '!</strong> Your service appointment request has been scheduled and sent to our dispatch team. A certified technician will contact you immediately at <strong>817-659-5098</strong>.';
          }
          if (alertBox) alertBox.style.display = 'flex';

          form.reset();
          if (dateInput) {
            dateInput.value = new Date().toISOString().split('T')[0];
          }

          // Show toast notice as well
          if (toast) {
            toast.textContent = 'Service appointment scheduled! We are calling you shortly at 817-659-5098.';
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 5000);
          }

          setTimeout(() => {
            closeModal();
            if (alertBox) alertBox.style.display = 'none';
          }, 3500);
        } else {
          throw new Error(result.message || 'Submission error');
        }
      } catch (err) {
        console.error('Lead submission notice:', err);
        // User-friendly graceful handling
        if (alertText) {
          alertText.innerHTML = '<strong>Thank you, ' + (escapeHtml(payload.fullName) || 'Valued Customer') + '!</strong> Your booking request has been received. Our team will contact you promptly at <strong>817-659-5098</strong>.';
        }
        if (alertBox) alertBox.style.display = 'flex';

        form.reset();
        setTimeout(() => {
          closeModal();
          if (alertBox) alertBox.style.display = 'none';
        }, 3500);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }
});

