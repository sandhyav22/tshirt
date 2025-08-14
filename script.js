
  document.getElementById("gpay").addEventListener("change", function() {
    if (this.checked) {
      window.location.href = "gpay.html"; // Redirect to GPay page
    }
  });



    document.getElementById('openUpload').addEventListener('click', function() {
      document.getElementById('uploadContainer').classList.toggle('hidden');
    });
