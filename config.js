window.ScheduleReorderConfig = window.ScheduleReorderConfig || {};
(function () {
  var protocol = (window.location && window.location.protocol) || '';
  var host = String((window.location && window.location.hostname) || '').toLowerCase();
  var isLocal = protocol === 'file:' || !host || host === 'localhost' || host === '127.0.0.1' || host === '::1';
  window.ScheduleReorderConfig.apiBaseUrl = window.ScheduleReorderConfig.apiBaseUrl || (isLocal
    ? 'http://localhost:3001/api'
    : 'https://cdcapi.onrender.com/api');
})();
