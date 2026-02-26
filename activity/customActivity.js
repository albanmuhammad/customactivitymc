var connection = new Postmonger.Session();
var payload = {};

// Saat Journey Builder sudah siap
connection.on("initActivity", function (data) {
  if (data) {
    payload = data;
    // Load konfigurasi yang sudah tersimpan sebelumnya
    var inArguments = payload.arguments.execute.inArguments;
    if (inArguments && inArguments.length > 0) {
      // Restore nilai yang sudah ada
      $("#phoneField").val(inArguments[0].phoneNumber || "");
    }
  }
  // Beritahu Journey Builder bahwa activity sudah siap
  connection.trigger("ready");
});

// Saat Journey Builder minta activity ditandai sebagai configured
connection.on("requestedTokens", function (tokens) {
  // Simpan token jika perlu untuk validasi
});

// Tombol Done diklik
$("#btnDone").on("click", function () {
  var selectedPhone = $("#phoneField").val();

  // Update inArguments dengan pilihan user
  payload.arguments.execute.inArguments = [{ phoneNumber: selectedPhone }];

  // Tandai activity sebagai sudah dikonfigurasi
  payload.metaData.isConfigured = true;

  // Kirim payload yang sudah diupdate ke Journey Builder
  connection.trigger("updateActivity", payload);
});

// Inisiasi koneksi
connection.trigger("ready");
