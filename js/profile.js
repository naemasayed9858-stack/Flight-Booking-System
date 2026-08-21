document.addEventListener("DOMContentLoaded", () => {
  let user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) return;
  let fullName = `${user.firstName} ${user.lastName}`;
  document.getElementById("display-name").textContent = fullName;
  document.getElementById("full-name").value = fullName;
  document.getElementById("email").value = user.email || "";
  document.getElementById("phone").value = user.phone || "";
  document.getElementById("passport").value = user.passport || "";

  let profileImg = document.getElementById("profile-img");

  if (user.profileImage) {
    profileImg.src = user.profileImage;
  }

  // Upload Image
  document.getElementById("image-upload").addEventListener("change", (e) => {
    let file = e.target.files[0];

    if (!file) return;

    let reader = new FileReader();

    reader.onload = () => {
      profileImg.src = reader.result;
      user.profileImage = reader.result;

      localStorage.setItem("currentUser", JSON.stringify(user));
    };

    reader.readAsDataURL(file);
  });

  // Save Profile
  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();

    let name = document.getElementById("full-name").value.trim();
    let parts = name.split(/\s+/);

    user.firstName = parts[0] || "";
    user.lastName = parts.slice(1).join(" ") || "";
    user.email = document.getElementById("email").value.trim();
    user.phone = document.getElementById("phone").value.trim();
    user.passport = document.getElementById("passport").value.trim();
    localStorage.setItem("currentUser", JSON.stringify(user));
    document.getElementById("display-name").textContent = name;
    alert("Profile updated successfully!");
  });
});
