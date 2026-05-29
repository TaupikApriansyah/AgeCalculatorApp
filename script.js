
const birthInput = document.getElementById("birthInput");
const calculateBtn = document.getElementById("calculateBtn");
const resultBox = document.getElementById("resultBox");
const ageText = document.getElementById("ageText");
const detailText = document.getElementById("detailText");

function calculateAge() {
  if (!birthInput.value) {
    alert("Pilih tanggal lahir terlebih dahulu.");
    return;
  }

  const birthDate = new Date(birthInput.value);
  const today = new Date();

  if (birthDate > today) {
    alert("Tanggal lahir tidak boleh melebihi tanggal hari ini.");
    return;
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += lastMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));

  ageText.textContent = `${years} Tahun ${months} Bulan ${days} Hari`;
  detailText.textContent = `Total sekitar ${totalDays.toLocaleString("id-ID")} hari sejak tanggal lahir.`;
  resultBox.classList.remove("hidden");
}

calculateBtn.addEventListener("click", calculateAge);
