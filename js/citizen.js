/* js/citizen.js */
document.getElementById('reportForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const location = document.getElementById('location').value;
  const message = document.getElementById('message').value;
  alert(`Report submitted for location: ${location}\nIssue: ${message}`);
});