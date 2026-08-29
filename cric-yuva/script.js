document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // PROFILE DATA HELPERS & DRAWER SYNC
  // ==========================================

  function displayProfilePhoto(photoDataUrl) {
    const profilePhoto = document.getElementById("profilePhoto");
    const drawerAvatar = document.getElementById("drawerAvatar");
    const savedName = localStorage.getItem("cricYuvaProfileName") || "";
    const initialText = savedName.trim() ? savedName.trim().charAt(0).toUpperCase() : "P";

    if (profilePhoto) {
      if (photoDataUrl) {
        profilePhoto.innerHTML = '<img src="' + photoDataUrl + '" alt="Profile Photo" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
      } else {
        profilePhoto.innerHTML = '<span id="profileInitial">' + (savedName.trim() ? savedName.trim().charAt(0).toUpperCase() : "PLAYER") + '</span>';
      }
    }

    if (drawerAvatar) {
      if (photoDataUrl) {
        drawerAvatar.innerHTML = '<img src="' + photoDataUrl + '" alt="User Avatar">';
      } else {
        drawerAvatar.innerHTML = '<span id="drawerAvatarInitial">' + initialText + '</span>';
      }
    }
  }

  function loadProfileData() {
    const savedMobile = localStorage.getItem("cricYuvaMobile") || "";
    const profileMobile = document.getElementById("profileMobile");
    if (profileMobile) profileMobile.value = localStorage.getItem("cricYuvaProfileMobile") || savedMobile;

    const profileName = document.getElementById("profileName");
    const savedName = localStorage.getItem("cricYuvaProfileName") || "";
    if (profileName) profileName.value = savedName;

    const profileEmail = document.getElementById("profileEmail");
    if (profileEmail) profileEmail.value = localStorage.getItem("cricYuvaProfileEmail") || "";

    const jerseyName = document.getElementById("jerseyName");
    if (jerseyName) jerseyName.value = localStorage.getItem("cricYuvaJerseyName") || "";

    const jerseyNumber = document.getElementById("jerseyNumber");
    if (jerseyNumber) jerseyNumber.value = localStorage.getItem("cricYuvaJerseyNumber") || "";

    const jerseySize = document.getElementById("jerseySize");
    if (jerseySize) jerseySize.value = localStorage.getItem("cricYuvaJerseySize") || "";

    const pantSize = document.getElementById("pantSize");
    if (pantSize) pantSize.value = localStorage.getItem("cricYuvaPantSize") || "";

    const dateOfBirth = document.getElementById("dateOfBirth");
    if (dateOfBirth) dateOfBirth.value = localStorage.getItem("cricYuvaDateOfBirth") || "";

    const savedPhoto = localStorage.getItem("cricYuvaProfilePhoto");
    displayProfilePhoto(savedPhoto);

    // Sync Drawer Header Info
    const drawerUserName = document.getElementById("drawerUserName");
    if (drawerUserName) {
      drawerUserName.textContent = savedName.trim() ? savedName : "Cric Yuva Player";
    }

    const drawerUserMobile = document.getElementById("drawerUserMobile");
    if (drawerUserMobile) {
      const mob = localStorage.getItem("cricYuvaProfileMobile") || savedMobile;
      drawerUserMobile.textContent = mob ? "+91 " + mob : "+91 Mobile";
    }
  }


  // ==========================================
  // SCREEN FUNCTION
  // ==========================================

  function showScreen(screenId) {
    document.querySelectorAll(".app-screen").forEach(function (screen) {
      screen.classList.remove("active");
    });

    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
      targetScreen.classList.add("active");
      window.scrollTo(0, 0);
    }
  }


  // ==========================================
  // STARTUP & NAVIGATION FLOW HELPERS
  // ==========================================

  function hasSavedAccount() {
    const mobile = localStorage.getItem("cricYuvaMobile");
    const pass = localStorage.getItem("cricYuvaPassword");
    return !!(mobile && mobile.trim() && pass);
  }

  function isProfileCompleted() {
    const profileName = localStorage.getItem("cricYuvaProfileName");
    return !!(profileName && profileName.trim().length > 0);
  }

  function isUserLoggedIn() {
    return localStorage.getItem("cricYuvaLoggedIn") === "true";
  }

  function getStartupTargetScreen() {
    const hasAccount = hasSavedAccount();
    const loggedIn = isUserLoggedIn();
    const profileDone = isProfileCompleted();

    // 1. If there is no saved account:
    //    Splash/Login screen -> Create Account/Login (Screen 2)
    if (!hasAccount) {
      return "screen2";
    }

    // 2. If account exists but profile is not completed:
    //    Open Profile Setup page (Screen 4)
    if (!profileDone) {
      return "screen4";
    }

    // 3 & 4. If account exists and profile is already completed:
    //    If user has NOT logged out: App reload/reopen must directly show MAIN HOME PAGE (Screen 5)
    if (loggedIn) {
      return "screen5";
    }

    // 5. If user logged out: show Login screen (Screen 2)
    return "screen2";
  }

  // Initial Data Sync & Splash Screen Auto-Transition
  if (isUserLoggedIn()) {
    loadProfileData();
  }

  const initialTargetScreen = getStartupTargetScreen();

  setTimeout(function () {
    const splashScreen = document.getElementById("screen1");
    if (splashScreen) splashScreen.classList.remove("active");

    showScreen(initialTargetScreen);
  }, 1800);


  // ==========================================
  // PASSWORD SHOW / HIDE (EYE TOGGLE)
  // ==========================================

  function setupPasswordEye(button, inputId) {
    if (!button) return;

    button.addEventListener("click", function () {
      const passwordInput = document.getElementById(inputId);
      if (!passwordInput) return;

      const icon = button.querySelector("i");

      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        if (icon) {
          icon.classList.remove("fa-eye");
          icon.classList.add("fa-eye-slash");
        }
      } else {
        passwordInput.type = "password";
        if (icon) {
          icon.classList.remove("fa-eye-slash");
          icon.classList.add("fa-eye");
        }
      }
    });
  }

  // LOGIN PASSWORD EYE
  setupPasswordEye(
    document.getElementById("loginEyeButton"),
    "loginPassword"
  );

  // NEW PASSWORD EYE
  setupPasswordEye(
    document.getElementById("newPasswordEye"),
    "newPassword"
  );

  // VERIFY PASSWORD EYE
  setupPasswordEye(
    document.getElementById("verifyPasswordEye"),
    "verifyPassword"
  );


  // ==========================================
  // NAVIGATION BUTTONS
  // ==========================================

  const createAccountButton = document.getElementById("createAccountButton");
  if (createAccountButton) {
    createAccountButton.addEventListener("click", function () {
      showScreen("screen3");
    });
  }

  document.querySelectorAll(".back-button").forEach(function (button) {
    button.addEventListener("click", function () {
      showScreen("screen2");
    });
  });

  // Profile Back Button (returns to Home Page Screen 5)
  const profileBackButton = document.getElementById("profileBackButton");
  if (profileBackButton) {
    profileBackButton.addEventListener("click", function () {
      showScreen("screen5");
    });
  }


  // ==========================================
  // CREATE NEW ACCOUNT - SAVE & AUTO-LOGIN -> OPEN PROFILE
  // ==========================================

  const saveAccountButton = document.getElementById("saveAccountButton");
  if (saveAccountButton) {
    saveAccountButton.addEventListener("click", function () {
      const mobile = document.getElementById("newMobile");
      const password = document.getElementById("newPassword");
      const verifyPassword = document.getElementById("verifyPassword");

      if (!mobile || !password || !verifyPassword) {
        alert("Input fields not found. Please check form.");
        return;
      }

      const mobileValue = mobile.value.trim();
      const passwordValue = password.value.trim();
      const verifyPasswordValue = verifyPassword.value.trim();

      if (mobileValue.length !== 10) {
        alert("Please enter a valid 10 digit mobile number.");
        return;
      }

      if (passwordValue.length < 4) {
        alert("Password must be at least 4 characters.");
        return;
      }

      if (passwordValue !== verifyPasswordValue) {
        alert("Password does not match!");
        return;
      }

      localStorage.setItem("cricYuvaMobile", mobileValue);
      localStorage.setItem("cricYuvaPassword", passwordValue);
      localStorage.setItem("cricYuvaLoggedIn", "true");

      loadProfileData();

      alert("Account created successfully! Now set up your Player Profile.");
      showScreen("screen4");
    });
  }


  // ==========================================
  // LOGIN BUTTON -> DIRECT TO MAIN HOME PAGE (SCREEN 5)
  // ==========================================

  const loginButton = document.getElementById("loginButton");
  if (loginButton) {
    loginButton.addEventListener("click", function () {
      const loginMobile = document.getElementById("loginMobile");
      const loginPassword = document.getElementById("loginPassword");

      if (!loginMobile || !loginPassword) return;

      const savedMobile = localStorage.getItem("cricYuvaMobile");
      const savedPassword = localStorage.getItem("cricYuvaPassword");

      if (!savedMobile || !savedPassword) {
        alert("Please create a new account first.");
        return;
      }

      if (
        loginMobile.value.trim() === savedMobile &&
        loginPassword.value === savedPassword
      ) {
        localStorage.setItem("cricYuvaLoggedIn", "true");
        loadProfileData();
        if (isProfileCompleted()) {
          showScreen("screen5");
        } else {
          showScreen("screen4");
        }
      } else {
        alert("Invalid mobile number or password!");
      }
    });
  }


  // ==========================================
  // LOGOUT (ONLY WAY TO CLEAR SESSION)
  // ==========================================

  function handleLogout() {
    localStorage.removeItem("cricYuvaLoggedIn");
    const loginMobile = document.getElementById("loginMobile");
    const loginPassword = document.getElementById("loginPassword");
    if (loginMobile) loginMobile.value = "";
    if (loginPassword) loginPassword.value = "";
    closeMenuDrawer();
    showScreen("screen2");
  }

  const headerLogoutButton = document.getElementById("headerLogoutButton");
  if (headerLogoutButton) {
    headerLogoutButton.addEventListener("click", handleLogout);
  }

  const drawerLogoutBtn = document.getElementById("drawerLogoutBtn");
  if (drawerLogoutBtn) {
    drawerLogoutBtn.addEventListener("click", handleLogout);
  }


  // ==========================================
  // PROFILE PHOTO (ADD & REPLACE VIA FILE PICKER)
  // ==========================================

  const replacePhotoBtn = document.getElementById("replacePhotoBtn");
  const profilePhoto = document.getElementById("profilePhoto");
  const profilePhotoInput = document.getElementById("profilePhotoInput");

  if (replacePhotoBtn && profilePhotoInput) {
    replacePhotoBtn.addEventListener("click", function () {
      profilePhotoInput.click();
    });
  }

  if (profilePhoto && profilePhotoInput) {
    profilePhoto.addEventListener("click", function () {
      profilePhotoInput.click();
    });
  }

  if (profilePhotoInput) {
    profilePhotoInput.addEventListener("change", function (event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function (e) {
        const dataUrl = e.target.result;
        displayProfilePhoto(dataUrl);
        localStorage.setItem("cricYuvaProfilePhoto", dataUrl);
      };
      reader.readAsDataURL(file);
    });
  }


  // ==========================================
  // PROFILE SAVE CHANGES -> TRANSITIONS DIRECTLY TO SCREEN 5 (HOME)
  // ==========================================

  const saveProfileButton = document.getElementById("saveProfileButton");
  if (saveProfileButton) {
    saveProfileButton.addEventListener("click", function () {
      const profileName = document.getElementById("profileName");
      const profileMobile = document.getElementById("profileMobile");
      const profileEmail = document.getElementById("profileEmail");
      const jerseyName = document.getElementById("jerseyName");
      const jerseyNumber = document.getElementById("jerseyNumber");
      const jerseySize = document.getElementById("jerseySize");
      const pantSize = document.getElementById("pantSize");
      const dateOfBirth = document.getElementById("dateOfBirth");

      if (profileName) localStorage.setItem("cricYuvaProfileName", profileName.value.trim());
      if (profileMobile) {
        const mob = profileMobile.value.trim();
        localStorage.setItem("cricYuvaProfileMobile", mob);
        if (mob) localStorage.setItem("cricYuvaMobile", mob);
      }
      if (profileEmail) localStorage.setItem("cricYuvaProfileEmail", profileEmail.value.trim());
      if (jerseyName) localStorage.setItem("cricYuvaJerseyName", jerseyName.value.trim());
      if (jerseyNumber) localStorage.setItem("cricYuvaJerseyNumber", jerseyNumber.value.trim());
      if (jerseySize) localStorage.setItem("cricYuvaJerseySize", jerseySize.value);
      if (pantSize) localStorage.setItem("cricYuvaPantSize", pantSize.value);
      if (dateOfBirth) localStorage.setItem("cricYuvaDateOfBirth", dateOfBirth.value);

      loadProfileData();

      alert("Profile changes saved successfully!");
      // Directly transition to MAIN HOME PAGE (Screen 5)
      showScreen("screen5");
    });
  }


  // ==========================================
  // 3-LINE MENU DRAWER CONTROLS
  // ==========================================

  const homeMenuBtn = document.getElementById("homeMenuBtn");
  const menuDrawer = document.getElementById("menuDrawer");
  const menuDrawerOverlay = document.getElementById("menuDrawerOverlay");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");

  function openMenuDrawer() {
    loadProfileData();
    if (menuDrawer) menuDrawer.classList.add("active");
    if (menuDrawerOverlay) menuDrawerOverlay.classList.add("active");
  }

  function closeMenuDrawer() {
    if (menuDrawer) menuDrawer.classList.remove("active");
    if (menuDrawerOverlay) menuDrawerOverlay.classList.remove("active");
  }

  if (homeMenuBtn) {
    homeMenuBtn.addEventListener("click", openMenuDrawer);
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener("click", closeMenuDrawer);
  }

  if (menuDrawerOverlay) {
    menuDrawerOverlay.addEventListener("click", closeMenuDrawer);
  }

  // Drawer Profile Click -> Open Screen 4 (Profile)
  const drawerItemProfile = document.getElementById("drawerItemProfile");
  const drawerProfileClick = document.getElementById("drawerProfileClick");

  function openProfileFromDrawer() {
    closeMenuDrawer();
    loadProfileData();
    showScreen("screen4");
  }

  if (drawerItemProfile) drawerItemProfile.addEventListener("click", openProfileFromDrawer);
  if (drawerProfileClick) drawerProfileClick.addEventListener("click", openProfileFromDrawer);

  // Drawer other items
  const drawerItemTeam = document.getElementById("drawerItemTeam");
  if (drawerItemTeam) {
    drawerItemTeam.addEventListener("click", function () {
      closeMenuDrawer();
      renderMyTeamPage();
      showScreen("screen6");
    });
  }

  const drawerItemMatches = document.getElementById("drawerItemMatches");
  if (drawerItemMatches) {
    drawerItemMatches.addEventListener("click", function () {
      closeMenuDrawer();
      showScreen("screen5");
      const matchSection = document.querySelector(".matches-slide-section");
      if (matchSection) matchSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  const drawerItemTournament = document.getElementById("drawerItemTournament");
  if (drawerItemTournament) {
    drawerItemTournament.addEventListener("click", function () {
      closeMenuDrawer();
      openTournamentScreen();
    });
  }

  const drawerItemStats = document.getElementById("drawerItemStats");
  if (drawerItemStats) {
    drawerItemStats.addEventListener("click", function () {
      closeMenuDrawer();
      renderPlayerStatsScreen();
      showScreen("screen10");
    });
  }

  const drawerItemSettings = document.getElementById("drawerItemSettings");
  if (drawerItemSettings) {
    drawerItemSettings.addEventListener("click", function () {
      closeMenuDrawer();
      alert("Settings: App version v2.4.0 (Latest)");
    });
  }

  const drawerItemHelp = document.getElementById("drawerItemHelp");
  if (drawerItemHelp) {
    drawerItemHelp.addEventListener("click", function () {
      closeMenuDrawer();
      alert("Cric Yuva Helpdesk: support@cricyuva.com | Helpline: 1800-YUVA-CRIC");
    });
  }


  // ==========================================
  // LIVE STREAM & SCORECARD TOGGLE
  // ==========================================

  const btnShowVideo = document.getElementById("btnShowVideo");
  const btnShowScorecard = document.getElementById("btnShowScorecard");
  const liveVideoContainer = document.getElementById("liveVideoContainer");
  const liveScorecardContainer = document.getElementById("liveScorecardContainer");

  if (btnShowVideo && btnShowScorecard) {
    btnShowVideo.addEventListener("click", function () {
      btnShowVideo.classList.add("active");
      btnShowScorecard.classList.remove("active");
      if (liveVideoContainer) liveVideoContainer.style.display = "block";
      if (liveScorecardContainer) liveScorecardContainer.style.display = "none";
    });

    btnShowScorecard.addEventListener("click", function () {
      btnShowScorecard.classList.add("active");
      btnShowVideo.classList.remove("active");
      if (liveVideoContainer) liveVideoContainer.style.display = "none";
      if (liveScorecardContainer) liveScorecardContainer.style.display = "block";
    });
  }

  // Social streaming buttons
  document.querySelectorAll(".stream-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const platform = btn.textContent.trim();
      alert("Connecting to Cric Yuva " + platform + " Official Live Stream...");
    });
  });


  // ==========================================
  // MATCH CENTER TABS (LIVE & PAST)
  // ==========================================

  const tabLiveMatches = document.getElementById("tabLiveMatches");
  const tabPastMatches = document.getElementById("tabPastMatches");
  const liveMatchesContainer = document.getElementById("liveMatchesContainer");
  const pastMatchesContainer = document.getElementById("pastMatchesContainer");

  if (tabLiveMatches && tabPastMatches) {
    tabLiveMatches.addEventListener("click", function () {
      tabLiveMatches.classList.add("active");
      tabPastMatches.classList.remove("active");
      if (liveMatchesContainer) liveMatchesContainer.style.display = "flex";
      if (pastMatchesContainer) pastMatchesContainer.style.display = "none";
    });

    tabPastMatches.addEventListener("click", function () {
      tabPastMatches.classList.add("active");
      tabLiveMatches.classList.remove("active");
      if (liveMatchesContainer) liveMatchesContainer.style.display = "none";
      if (pastMatchesContainer) pastMatchesContainer.style.display = "flex";
    });
  }


  // ==========================================
  // SCORECARD MODAL POPUP
  // ==========================================

  const scorecardModal = document.getElementById("scorecardModal");
  const scorecardCloseBtn = document.getElementById("scorecardCloseBtn");

  document.querySelectorAll(".view-scorecard-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (scorecardModal) scorecardModal.style.display = "flex";
    });
  });

  if (scorecardCloseBtn && scorecardModal) {
    scorecardCloseBtn.addEventListener("click", function () {
      scorecardModal.style.display = "none";
    });

    scorecardModal.addEventListener("click", function (e) {
      if (e.target === scorecardModal) {
        scorecardModal.style.display = "none";
      }
    });
  }


  // ==========================================
  // NOTIFICATIONS MODAL POPUP
  // ==========================================

  const notifButton = document.getElementById("notifButton");
  const notifModal = document.getElementById("notifModal");
  const notifCloseBtn = document.getElementById("notifCloseBtn");

  if (notifButton && notifModal) {
    notifButton.addEventListener("click", function () {
      notifModal.style.display = "flex";
    });
  }

  if (notifCloseBtn && notifModal) {
    notifCloseBtn.addEventListener("click", function () {
      notifModal.style.display = "none";
    });

    notifModal.addEventListener("click", function (e) {
      if (e.target === notifModal) {
        notifModal.style.display = "none";
      }
    });
  }


  // ==========================================
  // CENTER PLUS (+) QUICK ACTIONS MODAL
  // ==========================================

  const centerPlusBtn = document.getElementById("centerPlusBtn");
  const quickPlusModalBackdrop = document.getElementById("quickPlusModalBackdrop");
  const quickPlusCloseBtn = document.getElementById("quickPlusCloseBtn");

  if (centerPlusBtn && quickPlusModalBackdrop) {
    centerPlusBtn.addEventListener("click", function () {
      quickPlusModalBackdrop.style.display = "flex";
    });
  }

  if (quickPlusCloseBtn && quickPlusModalBackdrop) {
    quickPlusCloseBtn.addEventListener("click", function () {
      quickPlusModalBackdrop.style.display = "none";
    });

    quickPlusModalBackdrop.addEventListener("click", function (e) {
      if (e.target === quickPlusModalBackdrop) {
        quickPlusModalBackdrop.style.display = "none";
      }
    });
  }

  // Quick Action Buttons
  const qaStartMatch = document.getElementById("qaStartMatch");
  if (qaStartMatch) {
    qaStartMatch.addEventListener("click", function () {
      if (quickPlusModalBackdrop) quickPlusModalBackdrop.style.display = "none";
      openStartMatchSetup();
    });
  }

  const qaCreateTournament = document.getElementById("qaCreateTournament");
  if (qaCreateTournament) {
    qaCreateTournament.addEventListener("click", function () {
      if (quickPlusModalBackdrop) quickPlusModalBackdrop.style.display = "none";
      openCreateTournamentWizard();
    });
  }

  const qaAddTeam = document.getElementById("qaAddTeam");
  if (qaAddTeam) {
    qaAddTeam.addEventListener("click", function () {
      quickPlusModalBackdrop.style.display = "none";
      renderMyTeamPage();
      showScreen("screen6");
    });
  }

  const qaLiveStream = document.getElementById("qaLiveStream");
  if (qaLiveStream) {
    qaLiveStream.addEventListener("click", function () {
      quickPlusModalBackdrop.style.display = "none";
      alert("Live Stream: Connect Camera / RTMP Stream Key.");
    });
  }


  // ==========================================
  // HUB 4 OPTION CARDS
  // ==========================================

  const optMyTeam = document.getElementById("optMyTeam");
  if (optMyTeam) {
    optMyTeam.addEventListener("click", function () {
      renderMyTeamPage();
      showScreen("screen6");
    });
  }

  const optMatches = document.getElementById("optMatches");
  if (optMatches) {
    optMatches.addEventListener("click", function () {
      const matchSection = document.querySelector(".matches-slide-section");
      if (matchSection) matchSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  const optTournament = document.getElementById("optTournament");
  if (optTournament) {
    optTournament.addEventListener("click", function () {
      openTournamentScreen();
    });
  }

  const optStatistics = document.getElementById("optStatistics");
  if (optStatistics) {
    optStatistics.addEventListener("click", function () {
      renderPlayerStatsScreen();
      showScreen("screen10");
    });
  }


  // ==========================================
  // BOTTOM NAVIGATION BAR
  // ==========================================

  const navHome = document.getElementById("navHome");
  if (navHome) {
    navHome.addEventListener("click", function () {
      showScreen("screen5");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (navMatches) {
    navMatches.addEventListener("click", function () {
      renderMatchHistoryScreen();
      showScreen("screen9");
    });
  }

  const navUpdates = document.getElementById("navUpdates");
  if (navUpdates) {
    navUpdates.addEventListener("click", function () {
      if (notifModal) notifModal.style.display = "flex";
    });
  }

  const navMenu = document.getElementById("navMenu");
  if (navMenu) {
    navMenu.addEventListener("click", openMenuDrawer);
  }


  // ==========================================
  // FORGOT PASSWORD
  // ==========================================

  const forgotPasswordButton = document.getElementById("forgotPasswordButton");
  if (forgotPasswordButton) {
    forgotPasswordButton.addEventListener("click", function () {
      alert("Please create a new account or use your registered mobile number.");
    });
  }


  // ==========================================
  // SCREEN 6 — MY TEAM MODULE (STEP 3)
  // ==========================================

  const TEAM_STORAGE_KEY = "cricYuvaTeamData";
  let currentRoleFilter = "all";
  let tempTeamLogoDataUrl = "";
  let tempPlayerPhotoDataUrl = "";

  // Back Button Navigation (Team Screen -> Home Screen)
  const teamBackButton = document.getElementById("teamBackButton");
  if (teamBackButton) {
    teamBackButton.addEventListener("click", function () {
      showScreen("screen5");
    });
  }

  // Get Saved Team Data from localStorage
  function getTeamData() {
    try {
      const data = localStorage.getItem(TEAM_STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error("Error reading team data:", e);
      return null;
    }
  }

  // Save Team Data to localStorage
  function saveTeamData(teamData) {
    try {
      localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(teamData));
    } catch (e) {
      console.error("Error saving team data:", e);
    }
  }

  // Initialize Default Team (incorporates real user profile data if available)
  function initDefaultTeam() {
    const savedName = localStorage.getItem("cricYuvaProfileName") || localStorage.getItem("cricYuvaName") || "R. Sharma";
    const savedPhoto = localStorage.getItem("cricYuvaProfilePhoto") || "";
    const savedJersey = localStorage.getItem("cricYuvaJerseyNumber") || "45";

    const defaultTeam = {
      teamName: "Mumbai Yuva XI",
      teamLogo: "",
      captainName: savedName.trim() ? savedName : "R. Sharma",
      viceCaptainName: "V. Kohli",
      players: [
        {
          id: "p_1",
          name: savedName.trim() ? savedName : "R. Sharma",
          role: "Batsman",
          jersey: savedJersey || "45",
          isCaptain: true,
          isViceCaptain: false,
          photo: savedPhoto || ""
        },
        {
          id: "p_2",
          name: "V. Kohli",
          role: "Batsman",
          jersey: "18",
          isCaptain: false,
          isViceCaptain: true,
          photo: ""
        },
        {
          id: "p_3",
          name: "S. Gill",
          role: "Batsman",
          jersey: "77",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_4",
          name: "S. Yadav",
          role: "Batsman",
          jersey: "63",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_5",
          name: "H. Pandya",
          role: "All-Rounder",
          jersey: "33",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_6",
          name: "R. Jadeja",
          role: "All-Rounder",
          jersey: "8",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_7",
          name: "R. Pant",
          role: "Wicket Keeper",
          jersey: "17",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_8",
          name: "J. Bumrah",
          role: "Bowler",
          jersey: "93",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_9",
          name: "M. Shami",
          role: "Bowler",
          jersey: "11",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_10",
          name: "M. Siraj",
          role: "Bowler",
          jersey: "73",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        },
        {
          id: "p_11",
          name: "K. Yadav",
          role: "Bowler",
          jersey: "23",
          isCaptain: false,
          isViceCaptain: false,
          photo: ""
        }
      ]
    };

    saveTeamData(defaultTeam);
    return defaultTeam;
  }

  // Get Initials for Logo
  function getInitials(text) {
    if (!text) return "MY";
    const parts = text.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  // Render My Team Screen
  function renderMyTeamPage(filter = currentRoleFilter) {
    currentRoleFilter = filter;
    let team = getTeamData();

    // If no team in storage, load initial default squad
    if (!team) {
      team = initDefaultTeam();
    }

    const noTeamContainer = document.getElementById("noTeamContainer");
    const activeTeamContainer = document.getElementById("activeTeamContainer");

    if (!team || !team.players || team.players.length === 0) {
      if (noTeamContainer) noTeamContainer.style.display = "block";
      if (activeTeamContainer) activeTeamContainer.style.display = "none";
      return;
    }

    if (noTeamContainer) noTeamContainer.style.display = "none";
    if (activeTeamContainer) activeTeamContainer.style.display = "flex";

    // Set Team Header Data
    const teamNameDisplay = document.getElementById("teamNameDisplay");
    if (teamNameDisplay) teamNameDisplay.textContent = team.teamName || "My Team";

    const teamLogoDisplay = document.getElementById("teamLogoDisplay");
    if (teamLogoDisplay) {
      if (team.teamLogo) {
        teamLogoDisplay.innerHTML = `<img src="${team.teamLogo}" alt="${team.teamName}">`;
      } else {
        teamLogoDisplay.innerHTML = `<div class="team-logo-initials" id="teamLogoInitials">${getInitials(team.teamName)}</div>`;
      }
    }

    // Set Captain and Vice-Captain
    const captainPlayer = team.players.find(p => p.isCaptain);
    const vcPlayer = team.players.find(p => p.isViceCaptain);

    const teamCaptainDisplay = document.getElementById("teamCaptainDisplay");
    if (teamCaptainDisplay) {
      teamCaptainDisplay.textContent = captainPlayer ? captainPlayer.name : (team.captainName || "Not Assigned");
    }

    const teamViceCaptainDisplay = document.getElementById("teamViceCaptainDisplay");
    if (teamViceCaptainDisplay) {
      teamViceCaptainDisplay.textContent = vcPlayer ? vcPlayer.name : (team.viceCaptainName || "Not Assigned");
    }

    // Update Counts
    const totalCount = team.players.length;
    const batCount = team.players.filter(p => p.role === "Batsman").length;
    const bowlCount = team.players.filter(p => p.role === "Bowler").length;
    const arCount = team.players.filter(p => p.role === "All-Rounder").length;
    const wkCount = team.players.filter(p => p.role === "Wicket Keeper").length;

    const teamTotalPlayersCount = document.getElementById("teamTotalPlayersCount");
    if (teamTotalPlayersCount) teamTotalPlayersCount.innerHTML = `<i class="fa-solid fa-users"></i> ${totalCount} Players`;

    const squadListCount = document.getElementById("squadListCount");
    if (squadListCount) squadListCount.textContent = totalCount;

    const countAll = document.getElementById("countAll");
    if (countAll) countAll.textContent = totalCount;

    const countBat = document.getElementById("countBat");
    if (countBat) countBat.textContent = batCount;

    const countBowl = document.getElementById("countBowl");
    if (countBowl) countBowl.textContent = bowlCount;

    const countAllR = document.getElementById("countAllR");
    if (countAllR) countAllR.textContent = arCount;

    const countWk = document.getElementById("countWk");
    if (countWk) countWk.textContent = wkCount;

    // Filter Players
    let filteredPlayers = team.players;
    if (filter !== "all") {
      filteredPlayers = team.players.filter(p => p.role === filter);
    }

    // Render Players List
    const playersListContainer = document.getElementById("playersListContainer");
    if (playersListContainer) {
      if (filteredPlayers.length === 0) {
        playersListContainer.innerHTML = `
          <div style="text-align:center; padding: 24px; color: #8c93a4; font-size: 13px;">
            No players found for role <b>${filter}</b>.
          </div>
        `;
      } else {
        playersListContainer.innerHTML = filteredPlayers.map(player => {
          let roleBadgeClass = "bat-tag";
          let roleIcon = '<i class="fa-solid fa-baseball-bat-ball"></i>';
          
          if (player.role === "Bowler") {
            roleBadgeClass = "bowl-tag";
            roleIcon = '<i class="fa-solid fa-bullseye"></i>';
          } else if (player.role === "All-Rounder") {
            roleBadgeClass = "ar-tag";
            roleIcon = '<i class="fa-solid fa-bolt"></i>';
          } else if (player.role === "Wicket Keeper") {
            roleBadgeClass = "wk-tag";
            roleIcon = '<i class="fa-solid fa-mitten"></i>';
          }

          const isCapClass = player.isCaptain ? "is-captain" : (player.isViceCaptain ? "is-vice-captain" : "");
          const initials = getInitials(player.name);

          return `
            <div class="player-card-item ${isCapClass}" data-player-id="${player.id}">
              <div class="player-card-left">
                <div class="player-avatar-box">
                  ${player.photo ? `<img src="${player.photo}" alt="${player.name}">` : `<span>${initials}</span>`}
                </div>
                <div class="player-info-meta">
                  <div class="player-name-row">
                    <strong>${player.name}</strong>
                    ${player.jersey ? `<span class="player-jersey-badge">#${player.jersey}</span>` : ""}
                  </div>
                  <div class="player-role-tags">
                    ${player.isCaptain ? '<span class="role-badge captain-tag">👑 Captain</span>' : ""}
                    ${player.isViceCaptain ? '<span class="role-badge vc-tag">🎖️ Vice-Captain</span>' : ""}
                    <span class="role-badge ${roleBadgeClass}">${roleIcon} ${player.role}</span>
                  </div>
                </div>
              </div>
              <div class="player-card-actions">
                <button type="button" class="player-action-icon-btn btn-edit-player" data-id="${player.id}" title="Edit Player">
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button type="button" class="player-action-icon-btn delete-btn btn-delete-player" data-id="${player.id}" title="Remove Player">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            </div>
          `;
        }).join("");
      }
    }

    // Attach Player Action Handlers
    attachPlayerActionHandlers();
  }

  // Filter Chips Click
  const roleFilterChips = document.querySelectorAll(".role-filter-chip");
  roleFilterChips.forEach(chip => {
    chip.addEventListener("click", function () {
      roleFilterChips.forEach(c => c.classList.remove("active"));
      this.classList.add("active");
      const filter = this.getAttribute("data-filter") || "all";
      renderMyTeamPage(filter);
    });
  });

  // Attach Edit/Delete Listeners to rendered player cards
  function attachPlayerActionHandlers() {
    // Edit Player
    document.querySelectorAll(".btn-edit-player").forEach(btn => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const playerId = this.getAttribute("data-id");
        openEditPlayerModal(playerId);
      });
    });

    // Delete Player
    document.querySelectorAll(".btn-delete-player").forEach(btn => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const playerId = this.getAttribute("data-id");
        handleDeletePlayer(playerId);
      });
    });
  }

  function handleDeletePlayer(playerId) {
    const team = getTeamData();
    if (!team || !team.players) return;

    const player = team.players.find(p => p.id === playerId);
    if (!player) return;

    const confirmDelete = confirm(`Are you sure you want to remove ${player.name} from the squad?`);
    if (confirmDelete) {
      team.players = team.players.filter(p => p.id !== playerId);
      // If deleted player was captain, reset captain name
      if (player.isCaptain) {
        team.captainName = "Not Assigned";
      }
      if (player.isViceCaptain) {
        team.viceCaptainName = "Not Assigned";
      }
      saveTeamData(team);
      renderMyTeamPage(currentRoleFilter);
    }
  }

  // ==========================================
  // CREATE / EDIT TEAM MODAL
  // ==========================================

  const teamModal = document.getElementById("teamModal");
  const teamModalCloseBtn = document.getElementById("teamModalCloseBtn");
  const teamForm = document.getElementById("teamForm");
  const btnCreateTeamOpen = document.getElementById("btnCreateTeamOpen");
  const btnEditTeamOpen = document.getElementById("btnEditTeamOpen");
  const teamTopActionBtn = document.getElementById("teamTopActionBtn");
  const teamLogoFileInput = document.getElementById("teamLogoFileInput");
  const teamLogoPickerBox = document.getElementById("teamLogoPickerBox");
  const teamLogoModalPreview = document.getElementById("teamLogoModalPreview");
  const inputTeamName = document.getElementById("inputTeamName");
  const inputCaptainName = document.getElementById("inputCaptainName");
  const inputViceCaptainName = document.getElementById("inputViceCaptainName");
  const teamModalTitle = document.getElementById("teamModalTitle");

  function openTeamModal(isEdit = false) {
    const team = getTeamData() || {
      teamName: "",
      teamLogo: "",
      captainName: localStorage.getItem("cricYuvaProfileName") || "",
      viceCaptainName: "",
      players: []
    };

    if (teamModalTitle) {
      teamModalTitle.textContent = isEdit ? "Edit Team Details" : "Create Team";
    }

    if (inputTeamName) inputTeamName.value = team.teamName || "";
    if (inputCaptainName) inputCaptainName.value = team.captainName || localStorage.getItem("cricYuvaProfileName") || "";
    if (inputViceCaptainName) inputViceCaptainName.value = team.viceCaptainName || "";

    tempTeamLogoDataUrl = team.teamLogo || "";
    if (teamLogoModalPreview) {
      if (tempTeamLogoDataUrl) {
        teamLogoModalPreview.innerHTML = `<img src="${tempTeamLogoDataUrl}" alt="Preview">`;
      } else {
        teamLogoModalPreview.innerHTML = `<i class="fa-solid fa-shield-halved"></i>`;
      }
    }

    if (teamModal) teamModal.style.display = "flex";
  }

  if (btnCreateTeamOpen) btnCreateTeamOpen.addEventListener("click", () => openTeamModal(false));
  if (btnEditTeamOpen) btnEditTeamOpen.addEventListener("click", () => openTeamModal(true));
  if (teamTopActionBtn) teamTopActionBtn.addEventListener("click", () => openTeamModal(true));

  if (teamModalCloseBtn && teamModal) {
    teamModalCloseBtn.addEventListener("click", () => teamModal.style.display = "none");
    teamModal.addEventListener("click", (e) => {
      if (e.target === teamModal) teamModal.style.display = "none";
    });
  }

  // Team Logo Picker Click
  if (teamLogoPickerBox && teamLogoFileInput) {
    teamLogoPickerBox.addEventListener("click", () => teamLogoFileInput.click());
    teamLogoFileInput.addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (evt) {
          tempTeamLogoDataUrl = evt.target.result;
          if (teamLogoModalPreview) {
            teamLogoModalPreview.innerHTML = `<img src="${tempTeamLogoDataUrl}" alt="Preview">`;
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Team Form Submit
  if (teamForm) {
    teamForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = inputTeamName.value.trim();
      const capName = inputCaptainName.value.trim();
      const vcName = inputViceCaptainName.value.trim();

      if (!name) {
        alert("Please enter a team name.");
        return;
      }

      let team = getTeamData();
      if (!team) {
        team = initDefaultTeam();
      }

      team.teamName = name;
      team.teamLogo = tempTeamLogoDataUrl || team.teamLogo || "";
      team.captainName = capName;
      team.viceCaptainName = vcName;

      // Update captaincy flags on players
      if (capName && team.players.length > 0) {
        let capFound = false;
        team.players.forEach(p => {
          if (p.name.toLowerCase() === capName.toLowerCase()) {
            p.isCaptain = true;
            p.isViceCaptain = false;
            capFound = true;
          } else {
            p.isCaptain = false;
          }
        });
        // If captain not found in players list, promote first or add
        if (!capFound && team.players.length > 0) {
          team.players[0].name = capName;
          team.players[0].isCaptain = true;
        }
      }

      // Update vice captaincy flag
      if (vcName && team.players.length > 1) {
        team.players.forEach(p => {
          if (p.name.toLowerCase() === vcName.toLowerCase()) {
            p.isViceCaptain = true;
            p.isCaptain = false;
          }
        });
      }

      saveTeamData(team);
      if (teamModal) teamModal.style.display = "none";
      renderMyTeamPage(currentRoleFilter);
      alert("Team details saved successfully!");
    });
  }

  // ==========================================
  // ADD / EDIT PLAYER MODAL
  // ==========================================

  const playerModal = document.getElementById("playerModal");
  const playerModalCloseBtn = document.getElementById("playerModalCloseBtn");
  const playerForm = document.getElementById("playerForm");
  const btnAddPlayerOpen = document.getElementById("btnAddPlayerOpen");
  const playerPhotoFileInput = document.getElementById("playerPhotoFileInput");
  const playerPhotoPickerBox = document.getElementById("playerPhotoPickerBox");
  const playerPhotoModalPreview = document.getElementById("playerPhotoModalPreview");
  const inputPlayerName = document.getElementById("inputPlayerName");
  const selectPlayerRole = document.getElementById("selectPlayerRole");
  const inputPlayerJersey = document.getElementById("inputPlayerJersey");
  const checkIsCaptain = document.getElementById("checkIsCaptain");
  const checkIsViceCaptain = document.getElementById("checkIsViceCaptain");
  const editPlayerId = document.getElementById("editPlayerId");
  const playerModalTitle = document.getElementById("playerModalTitle");

  function openAddPlayerModal() {
    if (playerModalTitle) playerModalTitle.textContent = "Add Squad Player";
    if (editPlayerId) editPlayerId.value = "";
    if (inputPlayerName) inputPlayerName.value = "";
    if (selectPlayerRole) selectPlayerRole.value = "Batsman";
    if (inputPlayerJersey) inputPlayerJersey.value = "";
    if (checkIsCaptain) checkIsCaptain.checked = false;
    if (checkIsViceCaptain) checkIsViceCaptain.checked = false;

    tempPlayerPhotoDataUrl = "";
    if (playerPhotoModalPreview) {
      playerPhotoModalPreview.innerHTML = `<i class="fa-regular fa-user"></i>`;
    }

    if (playerModal) playerModal.style.display = "flex";
  }

  function openEditPlayerModal(id) {
    const team = getTeamData();
    if (!team || !team.players) return;
    const player = team.players.find(p => p.id === id);
    if (!player) return;

    if (playerModalTitle) playerModalTitle.textContent = "Edit Squad Player";
    if (editPlayerId) editPlayerId.value = player.id;
    if (inputPlayerName) inputPlayerName.value = player.name || "";
    if (selectPlayerRole) selectPlayerRole.value = player.role || "Batsman";
    if (inputPlayerJersey) inputPlayerJersey.value = player.jersey || "";
    if (checkIsCaptain) checkIsCaptain.checked = !!player.isCaptain;
    if (checkIsViceCaptain) checkIsViceCaptain.checked = !!player.isViceCaptain;

    tempPlayerPhotoDataUrl = player.photo || "";
    if (playerPhotoModalPreview) {
      if (tempPlayerPhotoDataUrl) {
        playerPhotoModalPreview.innerHTML = `<img src="${tempPlayerPhotoDataUrl}" alt="Preview">`;
      } else {
        playerPhotoModalPreview.innerHTML = `<i class="fa-regular fa-user"></i>`;
      }
    }

    if (playerModal) playerModal.style.display = "flex";
  }

  if (btnAddPlayerOpen) btnAddPlayerOpen.addEventListener("click", openAddPlayerModal);

  if (playerModalCloseBtn && playerModal) {
    playerModalCloseBtn.addEventListener("click", () => playerModal.style.display = "none");
    playerModal.addEventListener("click", (e) => {
      if (e.target === playerModal) playerModal.style.display = "none";
    });
  }

  // Mutually exclusive Captain & Vice-Captain checkboxes
  if (checkIsCaptain && checkIsViceCaptain) {
    checkIsCaptain.addEventListener("change", function () {
      if (this.checked) checkIsViceCaptain.checked = false;
    });
    checkIsViceCaptain.addEventListener("change", function () {
      if (this.checked) checkIsCaptain.checked = false;
    });
  }

  // Player Photo Picker Click
  if (playerPhotoPickerBox && playerPhotoFileInput) {
    playerPhotoPickerBox.addEventListener("click", () => playerPhotoFileInput.click());
    playerPhotoFileInput.addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (evt) {
          tempPlayerPhotoDataUrl = evt.target.result;
          if (playerPhotoModalPreview) {
            playerPhotoModalPreview.innerHTML = `<img src="${tempPlayerPhotoDataUrl}" alt="Preview">`;
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Player Form Submit
  if (playerForm) {
    playerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const pName = inputPlayerName.value.trim();
      const pRole = selectPlayerRole.value;
      const pJersey = inputPlayerJersey.value.trim();
      const isCap = checkIsCaptain.checked;
      const isVC = checkIsViceCaptain.checked;
      const targetId = editPlayerId.value;

      if (!pName) {
        alert("Please enter the player's name.");
        return;
      }

      let team = getTeamData();
      if (!team) team = initDefaultTeam();
      if (!team.players) team.players = [];

      // If new player is designated Captain, remove captaincy from others
      if (isCap) {
        team.players.forEach(p => p.isCaptain = false);
        team.captainName = pName;
      }

      // If new player is designated Vice-Captain, remove vice-captaincy from others
      if (isVC) {
        team.players.forEach(p => p.isViceCaptain = false);
        team.viceCaptainName = pName;
      }

      if (targetId) {
        // Edit existing player
        const player = team.players.find(p => p.id === targetId);
        if (player) {
          player.name = pName;
          player.role = pRole;
          player.jersey = pJersey;
          player.isCaptain = isCap;
          player.isViceCaptain = isVC;
          if (tempPlayerPhotoDataUrl) player.photo = tempPlayerPhotoDataUrl;
        }
      } else {
        // Add new player
        const newPlayer = {
          id: "p_" + Date.now(),
          name: pName,
          role: pRole,
          jersey: pJersey,
          isCaptain: isCap,
          isViceCaptain: isVC,
          photo: tempPlayerPhotoDataUrl || ""
        };
        team.players.push(newPlayer);
      }

      saveTeamData(team);
      if (playerModal) playerModal.style.display = "none";
      renderMyTeamPage(currentRoleFilter);
      alert(`${pName} saved to squad!`);
    });
  }

  // Reset Team Button
  const btnResetTeam = document.getElementById("btnResetTeam");
  if (btnResetTeam) {
    btnResetTeam.addEventListener("click", function () {
      const confirmReset = confirm("Reset squad back to standard default 11-player lineup?");
      if (confirmReset) {
        initDefaultTeam();
        renderMyTeamPage("all");
        alert("Squad reset to default lineup.");
      }
    });
  }


  // ==========================================
  // SCREEN 7 & 8 — START MATCH SETUP & SCORING (STEP 4)
  // ==========================================

  const MATCH_STORAGE_KEY = "cricYuvaActiveMatch";

  // Opponent Team Squad Presets
  const OPPONENT_PRESETS = {
    "Delhi Strikers": [
      { id: "ds_1", name: "A. Kumar", role: "Batsman", isCaptain: true, isViceCaptain: false, jersey: "1" },
      { id: "ds_2", name: "K. Verma", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "14" },
      { id: "ds_3", name: "P. Shaw", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "100" },
      { id: "ds_4", name: "M. Marsh", role: "All-Rounder", isCaptain: false, isViceCaptain: true, jersey: "8" },
      { id: "ds_5", name: "R. Pant", role: "Wicket Keeper", isCaptain: false, isViceCaptain: false, jersey: "17" },
      { id: "ds_6", name: "A. Patel", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "20" },
      { id: "ds_7", name: "L. Yadav", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "22" },
      { id: "ds_8", name: "A. Nortje", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "2" },
      { id: "ds_9", name: "K. Yadav", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "23" },
      { id: "ds_10", name: "I. Sharma", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "97" },
      { id: "ds_11", name: "K. Ahmed", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "71" }
    ],
    "Royal Kings Bangalore": [
      { id: "rkb_1", name: "F. du Plessis", role: "Batsman", isCaptain: true, isViceCaptain: false, jersey: "13" },
      { id: "rkb_2", name: "V. Kohli", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "18" },
      { id: "rkb_3", name: "R. Patidar", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "87" },
      { id: "rkb_4", name: "G. Maxwell", role: "All-Rounder", isCaptain: false, isViceCaptain: true, jersey: "32" },
      { id: "rkb_5", name: "C. Green", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "42" },
      { id: "rkb_6", name: "D. Karthik", role: "Wicket Keeper", isCaptain: false, isViceCaptain: false, jersey: "19" },
      { id: "rkb_7", name: "M. Lomror", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "7" },
      { id: "rkb_8", name: "K. Sharma", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "3" },
      { id: "rkb_9", name: "M. Siraj", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "73" },
      { id: "rkb_10", name: "L. Ferguson", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "69" },
      { id: "rkb_11", name: "Y. Dayal", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "12" }
    ],
    "Chennai Super XI": [
      { id: "csx_1", name: "R. Gaikwad", role: "Batsman", isCaptain: true, isViceCaptain: false, jersey: "31" },
      { id: "csx_2", name: "D. Conway", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "88" },
      { id: "csx_3", name: "A. Rahane", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "27" },
      { id: "csx_4", name: "S. Dube", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "25" },
      { id: "csx_5", name: "R. Jadeja", role: "All-Rounder", isCaptain: false, isViceCaptain: true, jersey: "8" },
      { id: "csx_6", name: "M.S. Dhoni", role: "Wicket Keeper", isCaptain: false, isViceCaptain: false, jersey: "7" },
      { id: "csx_7", name: "M. Ali", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "18" },
      { id: "csx_8", name: "S. Thakur", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "54" },
      { id: "csx_9", name: "D. Chahar", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "90" },
      { id: "csx_10", name: "M. Pathirana", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "9" },
      { id: "csx_11", name: "M. Theekshana", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "61" }
    ],
    "Gujarat Warriors": [
      { id: "gw_1", name: "S. Gill", role: "Batsman", isCaptain: true, isViceCaptain: false, jersey: "7" },
      { id: "gw_2", name: "W. Saha", role: "Wicket Keeper", isCaptain: false, isViceCaptain: false, jersey: "6" },
      { id: "gw_3", name: "S. Sudharsan", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "23" },
      { id: "gw_4", name: "D. Miller", role: "Batsman", isCaptain: false, isViceCaptain: true, jersey: "10" },
      { id: "gw_5", name: "A. Omarzai", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "44" },
      { id: "gw_6", name: "R. Tewatia", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "14" },
      { id: "gw_7", name: "R. Khan", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "19" },
      { id: "gw_8", name: "M. Shami", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "11" },
      { id: "gw_9", name: "M. Sharma", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "5" },
      { id: "gw_10", name: "U. Yadav", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "19" },
      { id: "gw_11", name: "N. Ahmad", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "82" }
    ],
    "Pune Blasters": [
      { id: "pb_1", name: "K. Rahul", role: "Batsman", isCaptain: true, isViceCaptain: false, jersey: "1" },
      { id: "pb_2", name: "Q. de Kock", role: "Wicket Keeper", isCaptain: false, isViceCaptain: false, jersey: "12" },
      { id: "pb_3", name: "D. Hooda", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "5" },
      { id: "pb_4", name: "N. Pooran", role: "Batsman", isCaptain: false, isViceCaptain: true, jersey: "29" },
      { id: "pb_5", name: "M. Stoinis", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "17" },
      { id: "pb_6", name: "A. Badoni", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "2" },
      { id: "pb_7", name: "K. Pandya", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "24" },
      { id: "pb_8", name: "R. Bishnoi", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "56" },
      { id: "pb_9", name: "N. Haq", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "78" },
      { id: "pb_10", name: "M. Khan", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "9" },
      { id: "pb_11", name: "Y. Thakur", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "33" }
    ],
    "Bengal Lions": [
      { id: "bl_1", name: "S. Iyer", role: "Batsman", isCaptain: true, isViceCaptain: false, jersey: "41" },
      { id: "bl_2", name: "P. Salt", role: "Wicket Keeper", isCaptain: false, isViceCaptain: false, jersey: "28" },
      { id: "bl_3", name: "V. Iyer", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "8" },
      { id: "bl_4", name: "N. Rana", role: "Batsman", isCaptain: false, isViceCaptain: true, jersey: "12" },
      { id: "bl_5", name: "A. Russell", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "12" },
      { id: "bl_6", name: "R. Singh", role: "Batsman", isCaptain: false, isViceCaptain: false, jersey: "35" },
      { id: "bl_7", name: "S. Narine", role: "All-Rounder", isCaptain: false, isViceCaptain: false, jersey: "74" },
      { id: "bl_8", name: "M. Starc", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "56" },
      { id: "bl_9", name: "H. Rana", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "22" },
      { id: "bl_10", name: "V. Chakravarthy", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "29" },
      { id: "bl_11", name: "C. Sakariya", role: "Bowler", isCaptain: false, isViceCaptain: false, jersey: "14" }
    ]
  };

  // State Variables for Setup Wizard
  let currentWizardStep = 1;
  let activeSquadTab = "teamA"; // 'teamA' or 'teamB'
  let teamASquadList = [];
  let teamBSquadList = [];
  let selectedPlayingXiTeamA = [];
  let selectedPlayingXiTeamB = [];
  let selectedOversCount = 20;

  // DOM Elements - Start Match Page
  const startMatchBackButton = document.getElementById("startMatchBackButton");
  const stepIndicator1 = document.getElementById("stepIndicator1");
  const stepIndicator2 = document.getElementById("stepIndicator2");
  const stepIndicator3 = document.getElementById("stepIndicator3");
  const stepLine1 = document.getElementById("stepLine1");
  const stepLine2 = document.getElementById("stepLine2");
  const matchStepCounterPill = document.getElementById("matchStepCounterPill");

  const wizardStep1 = document.getElementById("wizardStep1");
  const wizardStep2 = document.getElementById("wizardStep2");
  const wizardStep3 = document.getElementById("wizardStep3");

  const selectTeamA = document.getElementById("selectTeamA");
  const selectTeamB = document.getElementById("selectTeamB");
  const inputCustomTeamA = document.getElementById("inputCustomTeamA");
  const inputCustomTeamB = document.getElementById("inputCustomTeamB");
  const inputMatchTitle = document.getElementById("inputMatchTitle");
  const selectTournament = document.getElementById("selectTournament");
  const inputCustomTournament = document.getElementById("inputCustomTournament");
  const tournamentSelectGroup = document.getElementById("tournamentSelectGroup");
  const inputCustomOvers = document.getElementById("inputCustomOvers");
  const inputGroundName = document.getElementById("inputGroundName");
  const inputMatchDate = document.getElementById("inputMatchDate");
  const inputMatchTime = document.getElementById("inputMatchTime");
  const oversChips = document.querySelectorAll(".overs-chip");

  const btnGoToStep2 = document.getElementById("btnGoToStep2");
  const btnBackToStep1 = document.getElementById("btnBackToStep1");
  const btnGoToStep3 = document.getElementById("btnGoToStep3");
  const btnBackToStep2 = document.getElementById("btnBackToStep2");
  const btnFinalStartMatch = document.getElementById("btnFinalStartMatch");

  const tabSquadTeamA = document.getElementById("tabSquadTeamA");
  const tabSquadTeamB = document.getElementById("tabSquadTeamB");
  const tabTeamANameDisplay = document.getElementById("tabTeamANameDisplay");
  const tabTeamBNameDisplay = document.getElementById("tabTeamBNameDisplay");
  const badgeCountTeamA = document.getElementById("badgeCountTeamA");
  const badgeCountTeamB = document.getElementById("badgeCountTeamB");
  const squadSelectionStatusText = document.getElementById("squadSelectionStatusText");
  const playingXiListContainer = document.getElementById("playingXiListContainer");
  const trayCountDisplay = document.getElementById("trayCountDisplay");
  const trayChipsContainer = document.getElementById("trayChipsContainer");
  const btnSelectAllSquad = document.getElementById("btnSelectAllSquad");
  const btnClearSquad = document.getElementById("btnClearSquad");

  const btnFlipCoin = document.getElementById("btnFlipCoin");
  const tossCoin = document.getElementById("tossCoin");
  const tossResultBanner = document.getElementById("tossResultBanner");
  const tossWinnerTeamA = document.getElementById("tossWinnerTeamA");
  const tossWinnerTeamB = document.getElementById("tossWinnerTeamB");
  const tossLabelTeamA = document.getElementById("tossLabelTeamA");
  const tossLabelTeamB = document.getElementById("tossLabelTeamB");
  const tossOfficialCallout = document.getElementById("tossOfficialCallout");
  const tossCalloutSentence = document.getElementById("tossCalloutSentence");
  const sumFixture = document.getElementById("sumFixture");
  const sumFormat = document.getElementById("sumFormat");
  const sumVenue = document.getElementById("sumVenue");
  const sumBattingFirst = document.getElementById("sumBattingFirst");

  // DOM Elements - Screen 8 Live Scoring
  const liveScoreBackButton = document.getElementById("liveScoreBackButton");
  const btnLiveBackHome = document.getElementById("btnLiveBackHome");
  const btnLiveViewTeam = document.getElementById("btnLiveViewTeam");
  const btnLiveEditSetup = document.getElementById("btnLiveEditSetup");
  const liveScoreTournamentTag = document.getElementById("liveScoreTournamentTag");
  const liveScoreVenueTag = document.getElementById("liveScoreVenueTag");
  const liveScoreBattingTeam = document.getElementById("liveScoreBattingTeam");
  const liveScoreBowlingTeam = document.getElementById("liveScoreBowlingTeam");
  const liveScoreBattingLogo = document.getElementById("liveScoreBattingLogo");
  const liveScoreBowlingLogo = document.getElementById("liveScoreBowlingLogo");
  const liveScoreRunsWickets = document.getElementById("liveScoreRunsWickets");
  const liveScoreOversText = document.getElementById("liveScoreOversText");
  const liveScoreCrrValue = document.getElementById("liveScoreCrrValue");
  const liveScoreTossBannerText = document.getElementById("liveScoreTossBannerText");
  const liveStrikerName = document.getElementById("liveStrikerName");
  const liveNonStrikerName = document.getElementById("liveNonStrikerName");
  const liveBowlerName = document.getElementById("liveBowlerName");
  const liveSummaryTeamAName = document.getElementById("liveSummaryTeamAName");
  const liveSummaryTeamBName = document.getElementById("liveSummaryTeamBName");
  const liveSummaryTeamAPlayers = document.getElementById("liveSummaryTeamAPlayers");
  const liveSummaryTeamBPlayers = document.getElementById("liveSummaryTeamBPlayers");


  // Helper: Get Resolved Team Name
  function getResolvedTeamName(teamSide) {
    if (teamSide === "teamA") {
      const val = selectTeamA.value;
      if (val === "my_team") {
        const teamData = getTeamData() || initDefaultTeam();
        return teamData.teamName || "Mumbai Yuva XI";
      } else if (val === "custom") {
        return inputCustomTeamA.value.trim() || "Custom Team A";
      } else {
        return val;
      }
    } else {
      const val = selectTeamB.value;
      if (val === "my_team") {
        const teamData = getTeamData() || initDefaultTeam();
        return teamData.teamName || "Mumbai Yuva XI";
      } else if (val === "custom") {
        return inputCustomTeamB.value.trim() || "Opponent XI";
      } else {
        return val;
      }
    }
  }

  // Helper: Get Squad Roster for a given team name
  function getRosterForTeam(teamName, isMyTeam = false) {
    if (isMyTeam) {
      const teamData = getTeamData() || initDefaultTeam();
      return (teamData.players && teamData.players.length > 0) ? teamData.players : initDefaultTeam().players;
    }
    if (OPPONENT_PRESETS[teamName]) {
      return JSON.parse(JSON.stringify(OPPONENT_PRESETS[teamName]));
    }
    // Generate custom 11 players for custom opponent team
    const customPlayers = [];
    const roles = ["Batsman", "Batsman", "Batsman", "Batsman", "All-Rounder", "All-Rounder", "Wicket Keeper", "Bowler", "Bowler", "Bowler", "Bowler"];
    for (let i = 1; i <= 11; i++) {
      customPlayers.push({
        id: "custom_" + i + "_" + Date.now(),
        name: `${teamName} Player ${i}`,
        role: roles[i - 1] || "Batsman",
        isCaptain: i === 1,
        isViceCaptain: i === 2,
        jersey: String(i)
      });
    }
    return customPlayers;
  }

  // Helper: Set Step in Wizard
  function setWizardStep(stepNum) {
    currentWizardStep = stepNum;

    // Stepper header
    if (matchStepCounterPill) matchStepCounterPill.textContent = `Step ${stepNum}/3`;

    [stepIndicator1, stepIndicator2, stepIndicator3].forEach((ind, index) => {
      if (!ind) return;
      ind.classList.remove("active", "completed");
      if (index + 1 === stepNum) {
        ind.classList.add("active");
      } else if (index + 1 < stepNum) {
        ind.classList.add("completed");
      }
    });

    if (stepLine1) {
      if (stepNum > 1) stepLine1.classList.add("completed");
      else stepLine1.classList.remove("completed");
    }
    if (stepLine2) {
      if (stepNum > 2) stepLine2.classList.add("completed");
      else stepLine2.classList.remove("completed");
    }

    // View toggles
    if (wizardStep1) wizardStep1.style.display = stepNum === 1 ? "flex" : "none";
    if (wizardStep2) wizardStep2.style.display = stepNum === 2 ? "flex" : "none";
    if (wizardStep3) wizardStep3.style.display = stepNum === 3 ? "flex" : "none";

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Open Start Match Setup Wizard
  function openStartMatchSetup(opts) {
    setWizardStep(1);

    // Sync Team A dropdown with saved team name
    const teamData = getTeamData() || initDefaultTeam();
    const myTeamName = teamData.teamName || "Mumbai Yuva XI";
    if (selectTeamA && selectTeamA.options[0]) {
      selectTeamA.options[0].text = `🏏 ${myTeamName} (My Team)`;
    }

    // Pre-populate Date (Today) & Time (Now)
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    if (inputMatchDate) {
      inputMatchDate.value = (opts && opts.date) ? opts.date : `${yyyy}-${mm}-${dd}`;
    }

    const hh = String(today.getHours()).padStart(2, "0");
    const min = String(today.getMinutes()).padStart(2, "0");
    if (inputMatchTime) {
      inputMatchTime.value = (opts && opts.time) ? opts.time : `${hh}:${min}`;
    }

    if (opts) {
      if (opts.tournament && selectTournament) {
        let optFound = false;
        for (let i = 0; i < selectTournament.options.length; i++) {
          if (selectTournament.options[i].value.toLowerCase() === opts.tournament.toLowerCase()) {
            selectTournament.selectedIndex = i;
            optFound = true;
            break;
          }
        }
        if (!optFound) {
          selectTournament.value = "Custom";
          if (inputCustomTournament) {
            inputCustomTournament.style.display = "block";
            inputCustomTournament.value = opts.tournament;
          }
        }
      }
      if (opts.ground && inputGroundName) {
        inputGroundName.value = opts.ground;
      }
      if (opts.overs && oversChips) {
        oversChips.forEach(c => {
          if (parseInt(c.dataset.overs) === parseInt(opts.overs)) {
            oversChips.forEach(ch => ch.classList.remove("active"));
            c.classList.add("active");
            selectedOversCount = parseInt(opts.overs);
          }
        });
      }
      if (opts.teamA && selectTeamA) {
        let matchA = false;
        for (let i = 0; i < selectTeamA.options.length; i++) {
          if (selectTeamA.options[i].text.toLowerCase().includes(opts.teamA.toLowerCase())) {
            selectTeamA.selectedIndex = i;
            matchA = true;
            break;
          }
        }
        if (!matchA) {
          selectTeamA.value = "custom";
          if (inputCustomTeamA) {
            inputCustomTeamA.style.display = "block";
            inputCustomTeamA.value = opts.teamA;
          }
        }
      }
      if (opts.teamB && selectTeamB) {
        let matchB = false;
        for (let i = 0; i < selectTeamB.options.length; i++) {
          if (selectTeamB.options[i].text.toLowerCase().includes(opts.teamB.toLowerCase())) {
            selectTeamB.selectedIndex = i;
            matchB = true;
            break;
          }
        }
        if (!matchB) {
          selectTeamB.value = "custom";
          if (inputCustomTeamB) {
            inputCustomTeamB.style.display = "block";
            inputCustomTeamB.value = opts.teamB;
          }
        }
      }
      if (opts.fixtureId) {
        window.activeLinkedFixtureId = opts.fixtureId;
        window.activeLinkedTourneyId = opts.tourneyId;
      }
    }

    showScreen("screen7");
  }

  // Team Selection Change Listeners
  if (selectTeamA) {
    selectTeamA.addEventListener("change", function () {
      if (selectTeamA.value === "custom") {
        inputCustomTeamA.style.display = "block";
      } else {
        inputCustomTeamA.style.display = "none";
      }
    });
  }

  if (selectTeamB) {
    selectTeamB.addEventListener("change", function () {
      if (selectTeamB.value === "custom") {
        inputCustomTeamB.style.display = "block";
      } else {
        inputCustomTeamB.style.display = "none";
      }
    });
  }

  // Tournament Selection Change
  if (selectTournament) {
    selectTournament.addEventListener("change", function () {
      if (selectTournament.value === "Custom") {
        inputCustomTournament.style.display = "block";
      } else {
        inputCustomTournament.style.display = "none";
      }
    });
  }

  // Match Type Radio Change (Tournament vs Practice)
  const matchTypeRadios = document.querySelectorAll('input[name="matchTypeRadio"]');
  matchTypeRadios.forEach(radio => {
    radio.addEventListener("change", function () {
      if (tournamentSelectGroup) {
        if (this.value === "Practice Match") {
          tournamentSelectGroup.style.opacity = "0.4";
        } else {
          tournamentSelectGroup.style.opacity = "1";
        }
      }
    });
  });

  // Overs Quick Chips
  oversChips.forEach(chip => {
    chip.addEventListener("click", function () {
      oversChips.forEach(c => c.classList.remove("active"));
      this.classList.add("active");
      const val = parseInt(this.getAttribute("data-overs"), 10);
      selectedOversCount = val;
      if (inputCustomOvers) inputCustomOvers.value = val;
    });
  });

  if (inputCustomOvers) {
    inputCustomOvers.addEventListener("input", function () {
      const val = parseInt(this.value, 10);
      if (val > 0) {
        selectedOversCount = val;
        oversChips.forEach(c => {
          if (parseInt(c.getAttribute("data-overs"), 10) === val) {
            c.classList.add("active");
          } else {
            c.classList.remove("active");
          }
        });
      }
    });
  }

  // Render Step 2: Playing XI Roster
  function renderPlayingXiList() {
    if (!playingXiListContainer) return;
    playingXiListContainer.innerHTML = "";

    const isTeamA = activeSquadTab === "teamA";
    const squadList = isTeamA ? teamASquadList : teamBSquadList;
    const selectedList = isTeamA ? selectedPlayingXiTeamA : selectedPlayingXiTeamB;
    const teamName = getResolvedTeamName(isTeamA ? "teamA" : "teamB");

    if (squadSelectionStatusText) {
      squadSelectionStatusText.textContent = `Selecting Playing XI for ${teamName} (${selectedList.length}/${squadList.length} Selected)`;
    }

    if (badgeCountTeamA) badgeCountTeamA.textContent = `${selectedPlayingXiTeamA.length} Selected`;
    if (badgeCountTeamB) badgeCountTeamB.textContent = `${selectedPlayingXiTeamB.length} Selected`;
    if (trayCountDisplay) trayCountDisplay.textContent = selectedList.length;

    squadList.forEach(player => {
      const isSelected = selectedList.some(p => p.id === player.id || p.name === player.name);

      const item = document.createElement("div");
      item.className = "playing-xi-item" + (isSelected ? " selected" : "");

      const roleIcon = player.role === "Batsman" ? "🏏" : player.role === "Bowler" ? "🎯" : player.role === "All-Rounder" ? "⚡" : "🧤";
      const desigTag = player.isCaptain ? " 👑 (C)" : player.isViceCaptain ? " 🎖️ (VC)" : "";

      item.innerHTML = `
        <div class="playing-xi-item-left">
          <div class="player-checkbox-custom">
            <i class="fa-solid fa-check"></i>
          </div>
          <div class="playing-xi-avatar">
            ${player.photo ? `<img src="${player.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">` : (player.name ? player.name.charAt(0).toUpperCase() : "P")}
          </div>
          <div>
            <div class="playing-xi-name">${player.name}${desigTag}</div>
            <span class="playing-xi-role-pill">${roleIcon} ${player.role} ${player.jersey ? `• #${player.jersey}` : ""}</span>
          </div>
        </div>
      `;

      item.addEventListener("click", function () {
        togglePlayerPlayingXi(player, isTeamA);
      });

      playingXiListContainer.appendChild(item);
    });

    renderSelectedTrayChips();
  }

  // Toggle Player in/out of Playing XI
  function togglePlayerPlayingXi(player, isTeamA) {
    let selectedList = isTeamA ? selectedPlayingXiTeamA : selectedPlayingXiTeamB;
    const existingIndex = selectedList.findIndex(p => p.id === player.id || p.name === player.name);

    if (existingIndex > -1) {
      selectedList.splice(existingIndex, 1);
    } else {
      // Prevent duplicate
      if (!selectedList.some(p => p.id === player.id || p.name === player.name)) {
        selectedList.push(player);
      }
    }

    if (isTeamA) selectedPlayingXiTeamA = selectedList;
    else selectedPlayingXiTeamB = selectedList;

    renderPlayingXiList();
  }

  // Render Selected Tray Chips
  function renderSelectedTrayChips() {
    if (!trayChipsContainer) return;
    trayChipsContainer.innerHTML = "";

    const isTeamA = activeSquadTab === "teamA";
    const selectedList = isTeamA ? selectedPlayingXiTeamA : selectedPlayingXiTeamB;

    if (selectedList.length === 0) {
      trayChipsContainer.innerHTML = `<span style="font-size:11px; color:#7d8597;">No players selected yet. Tap players above to select.</span>`;
      return;
    }

    selectedList.forEach(player => {
      const chip = document.createElement("span");
      chip.className = "tray-chip";
      const desig = player.isCaptain ? "(C)" : player.isViceCaptain ? "(VC)" : "";
      chip.innerHTML = `<span>${player.name} ${desig}</span>`;
      trayChipsContainer.appendChild(chip);
    });
  }

  // Step 2 Tab Buttons
  if (tabSquadTeamA) {
    tabSquadTeamA.addEventListener("click", function () {
      activeSquadTab = "teamA";
      tabSquadTeamA.classList.add("active");
      tabSquadTeamB.classList.remove("active");
      renderPlayingXiList();
    });
  }

  if (tabSquadTeamB) {
    tabSquadTeamB.addEventListener("click", function () {
      activeSquadTab = "teamB";
      tabSquadTeamB.classList.add("active");
      tabSquadTeamA.classList.remove("active");
      renderPlayingXiList();
    });
  }

  // Step 2 Quick Tools (Select All & Reset)
  if (btnSelectAllSquad) {
    btnSelectAllSquad.addEventListener("click", function () {
      const isTeamA = activeSquadTab === "teamA";
      if (isTeamA) {
        selectedPlayingXiTeamA = [...teamASquadList];
      } else {
        selectedPlayingXiTeamB = [...teamBSquadList];
      }
      renderPlayingXiList();
    });
  }

  if (btnClearSquad) {
    btnClearSquad.addEventListener("click", function () {
      const isTeamA = activeSquadTab === "teamA";
      if (isTeamA) {
        selectedPlayingXiTeamA = [];
      } else {
        selectedPlayingXiTeamB = [];
      }
      renderPlayingXiList();
    });
  }

  // STEP 1 -> STEP 2 (Proceed to Playing XI)
  if (btnGoToStep2) {
    btnGoToStep2.addEventListener("click", function () {
      const teamAName = getResolvedTeamName("teamA");
      const teamBName = getResolvedTeamName("teamB");

      if (!teamAName) {
        alert("Please select or enter Team A name.");
        return;
      }
      if (!teamBName) {
        alert("Please select or enter Team B name.");
        return;
      }
      if (teamAName.trim().toLowerCase() === teamBName.trim().toLowerCase()) {
        alert("Team A and Team B cannot be the exact same team. Please choose different competing teams.");
        return;
      }
      if (!inputMatchTitle.value.trim()) {
        alert("Please enter a match title.");
        return;
      }
      if (!inputGroundName.value.trim()) {
        alert("Please enter the ground name & location.");
        return;
      }
      if (!inputMatchDate.value || !inputMatchTime.value) {
        alert("Please select match date and time.");
        return;
      }

      // Populate rosters
      const isTeamAMyTeam = selectTeamA.value === "my_team";
      const isTeamBMyTeam = selectTeamB.value === "my_team";
      teamASquadList = getRosterForTeam(teamAName, isTeamAMyTeam);
      teamBSquadList = getRosterForTeam(teamBName, isTeamBMyTeam);

      // Auto-select all by default if not previously chosen
      if (selectedPlayingXiTeamA.length === 0) {
        selectedPlayingXiTeamA = [...teamASquadList];
      }
      if (selectedPlayingXiTeamB.length === 0) {
        selectedPlayingXiTeamB = [...teamBSquadList];
      }

      if (tabTeamANameDisplay) tabTeamANameDisplay.textContent = teamAName;
      if (tabTeamBNameDisplay) tabTeamBNameDisplay.textContent = teamBName;

      activeSquadTab = "teamA";
      if (tabSquadTeamA) tabSquadTeamA.classList.add("active");
      if (tabSquadTeamB) tabSquadTeamB.classList.remove("active");

      setWizardStep(2);
      renderPlayingXiList();
    });
  }

  // STEP 2 -> STEP 1 (Back to Match Setup)
  if (btnBackToStep1) {
    btnBackToStep1.addEventListener("click", function () {
      setWizardStep(1);
    });
  }

  // STEP 2 -> STEP 3 (Proceed to Toss)
  if (btnGoToStep3) {
    btnGoToStep3.addEventListener("click", function () {
      const teamAName = getResolvedTeamName("teamA");
      const teamBName = getResolvedTeamName("teamB");

      if (selectedPlayingXiTeamA.length < 2) {
        alert(`Please select at least 2 playing players for ${teamAName} (11 recommended).`);
        return;
      }
      if (selectedPlayingXiTeamB.length < 2) {
        alert(`Please select at least 2 playing players for ${teamBName} (11 recommended).`);
        return;
      }

      // Update Step 3 Toss Labels & Summary
      if (tossLabelTeamA) tossLabelTeamA.textContent = teamAName;
      if (tossLabelTeamB) tossLabelTeamB.textContent = teamBName;

      updateTossSummaryUI();
      setWizardStep(3);
    });
  }

  // STEP 3 -> STEP 2 (Back to Playing XI)
  if (btnBackToStep2) {
    btnBackToStep2.addEventListener("click", function () {
      setWizardStep(2);
    });
  }

  // Update Toss Summary UI
  function updateTossSummaryUI() {
    const teamAName = getResolvedTeamName("teamA");
    const teamBName = getResolvedTeamName("teamB");
    const isWinnerTeamA = tossWinnerTeamA && tossWinnerTeamA.checked;
    const winnerName = isWinnerTeamA ? teamAName : teamBName;
    const loserName = isWinnerTeamA ? teamBName : teamAName;

    const decisionRadio = document.querySelector('input[name="tossDecisionRadio"]:checked');
    const decision = decisionRadio ? decisionRadio.value : "Bat";

    if (tossCalloutSentence) {
      tossCalloutSentence.textContent = `${winnerName} won the toss and elected to ${decision.toUpperCase()} first.`;
    }

    const battingFirst = decision === "Bat" ? winnerName : loserName;

    if (sumFixture) sumFixture.textContent = `${teamAName} vs ${teamBName}`;
    if (sumFormat) sumFormat.textContent = `${selectedOversCount} Overs • ${document.querySelector('input[name="matchTypeRadio"]:checked')?.value || "Match"}`;
    if (sumVenue) sumVenue.textContent = inputGroundName.value.trim() || "Wankhede Stadium";
    if (sumBattingFirst) sumBattingFirst.textContent = `Batting 1st: ${battingFirst}`;
  }

  // Toss Winner & Decision Change Listeners
  if (tossWinnerTeamA) tossWinnerTeamA.addEventListener("change", updateTossSummaryUI);
  if (tossWinnerTeamB) tossWinnerTeamB.addEventListener("change", updateTossSummaryUI);
  const tossDecisionRadios = document.querySelectorAll('input[name="tossDecisionRadio"]');
  tossDecisionRadios.forEach(r => r.addEventListener("change", updateTossSummaryUI));

  // Flip Coin Button Click Simulation
  if (btnFlipCoin && tossCoin) {
    btnFlipCoin.addEventListener("click", function () {
      tossCoin.classList.remove("flipping");
      void tossCoin.offsetWidth; // force reflow
      tossCoin.classList.add("flipping");
      if (tossResultBanner) tossResultBanner.innerHTML = `<span>Spinning coin in the air...</span>`;

      setTimeout(() => {
        const isHeads = Math.random() >= 0.5;
        const resultSide = isHeads ? "HEADS" : "TAILS";
        const teamAName = getResolvedTeamName("teamA");
        const teamBName = getResolvedTeamName("teamB");
        const randomWinner = Math.random() >= 0.5 ? "teamA" : "teamB";

        if (randomWinner === "teamA" && tossWinnerTeamA) {
          tossWinnerTeamA.checked = true;
        } else if (tossWinnerTeamB) {
          tossWinnerTeamB.checked = true;
        }

        const winnerTeamName = randomWinner === "teamA" ? teamAName : teamBName;
        if (tossResultBanner) {
          tossResultBanner.innerHTML = `<span>🪙 Result: <strong>${resultSide}</strong>! Suggested Winner: <strong>${winnerTeamName}</strong></span>`;
        }

        updateTossSummaryUI();
      }, 1400);
    });
  }

  // START MATCH (FINAL LAUNCH)
  if (btnFinalStartMatch) {
    btnFinalStartMatch.addEventListener("click", function () {
      const teamAName = getResolvedTeamName("teamA");
      const teamBName = getResolvedTeamName("teamB");
      const matchTitle = inputMatchTitle.value.trim() || "T20 Match";
      const ground = inputGroundName.value.trim() || "Main Cricket Ground";
      const date = inputMatchDate.value;
      const time = inputMatchTime.value;
      const matchType = document.querySelector('input[name="matchTypeRadio"]:checked')?.value || "Tournament Match";
      let tournament = selectTournament.value;
      if (tournament === "Custom") tournament = inputCustomTournament.value.trim() || "Cric Yuva Series";

      const isWinnerTeamA = tossWinnerTeamA && tossWinnerTeamA.checked;
      const tossWinnerName = isWinnerTeamA ? teamAName : teamBName;
      const tossDecision = document.querySelector('input[name="tossDecisionRadio"]:checked')?.value || "Bat";
      const battingFirstName = tossDecision === "Bat" ? tossWinnerName : (isWinnerTeamA ? teamBName : teamAName);
      const bowlingFirstName = battingFirstName === teamAName ? teamBName : teamAName;

      const battingPlayingXi = battingFirstName === teamAName ? selectedPlayingXiTeamA : selectedPlayingXiTeamB;
      const bowlingPlayingXi = bowlingFirstName === teamAName ? selectedPlayingXiTeamA : selectedPlayingXiTeamB;

      // Build Innings 1 State
      const innings1State = createInningsStructure(battingFirstName, bowlingFirstName, battingPlayingXi, bowlingPlayingXi);

      // Construct Complete Active Match Structure
      const activeMatch = {
        matchId: "match_" + Date.now(),
        title: matchTitle,
        type: matchType,
        tournament: tournament,
        fixtureId: window.activeLinkedFixtureId || null,
        tourneyId: window.activeLinkedTourneyId || null,
        overs: selectedOversCount,
        ground: ground,
        date: date,
        time: time,
        teamA: {
          name: teamAName,
          playingXi: selectedPlayingXiTeamA
        },
        teamB: {
          name: teamBName,
          playingXi: selectedPlayingXiTeamB
        },
        toss: {
          winner: tossWinnerName,
          decision: tossDecision,
          battingFirst: battingFirstName,
          bowlingFirst: bowlingFirstName
        },
        currentInningIndex: 1,
        innings1: innings1State,
        innings2: null,
        status: "LIVE",
        historyStack: [],
        createdAt: new Date().toISOString()
      };

      // Save to localStorage
      saveActiveMatchState(activeMatch);

      // Render Screen 8 Live Scoring Page
      renderLiveScoringPage(activeMatch);
      showScreen("screen8");
    });
  }

  // ==========================================
  // STEP 5: LIVE SCORING ENGINE & STATE HELPERS
  // ==========================================

  function createInningsStructure(battingTeamName, bowlingTeamName, battingPlayingXi, bowlingPlayingXi) {
    const battingPlayers = (battingPlayingXi || []).map((p, idx) => ({
      name: p.name,
      role: p.role,
      runs: 0,
      balls: 0,
      fours: 0,
      sixes: 0,
      isOut: false,
      dismissal: "",
      isAtCrease: idx < 2,
      isStriker: idx === 0
    }));

    const openingBowler = (bowlingPlayingXi || []).find(p => p.role === "Bowler") || bowlingPlayingXi[bowlingPlayingXi.length - 1] || { name: "Opening Bowler", role: "Bowler" };

    const bowlingPlayers = (bowlingPlayingXi || []).map(p => ({
      name: p.name,
      role: p.role,
      overs: 0,
      balls: 0,
      maidens: 0,
      runs: 0,
      wickets: 0,
      isCurrentBowler: p.name === openingBowler.name,
      lastOverBowled: -1
    }));

    return {
      battingTeam: battingTeamName,
      bowlingTeam: bowlingTeamName,
      totalRuns: 0,
      wickets: 0,
      overs: 0,
      balls: 0,
      extras: { wide: 0, noBall: 0, bye: 0, legBye: 0, penalty: 0, total: 0 },
      batting: battingPlayers,
      bowling: bowlingPlayers,
      currentOverDeliveries: [],
      allDeliveries: [],
      commentary: [],
      fallOfWickets: []
    };
  }

  function getActiveMatch() {
    try {
      const saved = localStorage.getItem(MATCH_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Error reading active match:", e);
    }
    return null;
  }

  function saveActiveMatchState(match) {
    if (!match) return;
    try {
      localStorage.setItem(MATCH_STORAGE_KEY, JSON.stringify(match));
    } catch (e) {
      console.error("Error saving active match:", e);
    }
  }

  function getCurrentInnings(match) {
    if (!match) return null;
    return match.currentInningIndex === 2 ? match.innings2 : match.innings1;
  }

  function saveMatchHistorySnapshot(match) {
    if (!match) return;
    if (!match.historyStack) match.historyStack = [];
    // Keep last 30 snapshots for robust memory usage
    if (match.historyStack.length > 30) match.historyStack.shift();
    
    // Create snapshot clone without circular historyStack
    const snapshot = {
      currentInningIndex: match.currentInningIndex,
      status: match.status,
      innings1: JSON.parse(JSON.stringify(match.innings1)),
      innings2: match.innings2 ? JSON.parse(JSON.stringify(match.innings2)) : null
    };
    match.historyStack.push(snapshot);
  }

  // ==========================================
  // RENDER LIVE SCORING PAGE & SCOREBOARDS
  // ==========================================

  function renderLiveScoringPage(match) {
    if (!match) match = getActiveMatch();
    if (!match) return;

    const innings = getCurrentInnings(match);
    if (!innings) return;

    // Header Tags
    const liveScoreTournamentTag = document.getElementById("liveScoreTournamentTag");
    const liveScoreVenueTag = document.getElementById("liveScoreVenueTag");
    if (liveScoreTournamentTag) liveScoreTournamentTag.textContent = `🏆 ${match.tournament}`;
    if (liveScoreVenueTag) liveScoreVenueTag.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${match.ground}`;

    // Batting & Bowling Team Names & Crests
    const liveScoreBattingTeam = document.getElementById("liveScoreBattingTeam");
    const liveScoreBowlingTeam = document.getElementById("liveScoreBowlingTeam");
    const liveScoreBattingLogo = document.getElementById("liveScoreBattingLogo");
    const liveScoreBowlingLogo = document.getElementById("liveScoreBowlingLogo");
    const liveInningStatusPill = document.getElementById("liveInningStatusPill");

    if (liveScoreBattingTeam) liveScoreBattingTeam.textContent = innings.battingTeam;
    if (liveScoreBowlingTeam) liveScoreBowlingTeam.textContent = innings.bowlingTeam;

    if (liveScoreBattingLogo) {
      const initials = innings.battingTeam.split(" ").map(w => w.charAt(0)).join("").substring(0, 2).toUpperCase() || "BA";
      liveScoreBattingLogo.textContent = initials;
    }
    if (liveScoreBowlingLogo) {
      const initials = innings.bowlingTeam.split(" ").map(w => w.charAt(0)).join("").substring(0, 2).toUpperCase() || "BO";
      liveScoreBowlingLogo.textContent = initials;
    }

    if (liveInningStatusPill) {
      liveInningStatusPill.textContent = match.currentInningIndex === 2 ? "2nd Inning • Chasing" : "1st Inning • Batting";
    }

    // Score & Overs Display
    const liveScoreRunsWickets = document.getElementById("liveScoreRunsWickets");
    const liveScoreOversText = document.getElementById("liveScoreOversText");
    const liveScoreCrrValue = document.getElementById("liveScoreCrrValue");

    if (liveScoreRunsWickets) liveScoreRunsWickets.textContent = `${innings.totalRuns}/${innings.wickets}`;
    if (liveScoreOversText) liveScoreOversText.textContent = `(${innings.overs}.${innings.balls} / ${match.overs} Ov)`;

    // Calculate CRR (Current Run Rate)
    const totalDeliveries = (innings.overs * 6) + innings.balls;
    const crr = totalDeliveries > 0 ? ((innings.totalRuns / totalDeliveries) * 6).toFixed(2) : "0.00";
    if (liveScoreCrrValue) liveScoreCrrValue.textContent = crr;

    // 2nd Innings Target & Situation Equation Banner
    const liveTargetBanner = document.getElementById("liveTargetBanner");
    const liveTargetRuns = document.getElementById("liveTargetRuns");
    const liveTargetEquation = document.getElementById("liveTargetEquation");

    if (match.currentInningIndex === 2 && match.innings1) {
      if (liveTargetBanner) liveTargetBanner.style.display = "flex";
      const target = match.innings1.totalRuns + 1;
      const runsNeeded = target - innings.totalRuns;
      const maxBalls = match.overs * 6;
      const ballsRemaining = Math.max(0, maxBalls - totalDeliveries);
      const rrr = ballsRemaining > 0 ? Math.max(0, (runsNeeded / ballsRemaining) * 6).toFixed(2) : "0.00";

      if (liveTargetRuns) liveTargetRuns.textContent = target;
      if (liveTargetEquation) {
        if (runsNeeded <= 0) {
          liveTargetEquation.innerHTML = `<span style="color:#34d399;font-weight:900;">🎉 TARGET ACHIEVED! ${innings.battingTeam} won!</span>`;
        } else {
          liveTargetEquation.textContent = `Need ${runsNeeded} runs in ${ballsRemaining} balls • RRR: ${rrr}`;
        }
      }
    } else {
      if (liveTargetBanner) liveTargetBanner.style.display = "none";
    }

    // Toss Banner
    const liveScoreTossBannerText = document.getElementById("liveScoreTossBannerText");
    if (liveScoreTossBannerText && match.toss) {
      liveScoreTossBannerText.textContent = `${match.toss.winner} won the toss and elected to ${match.toss.decision.toLowerCase()} first.`;
    }

    // Batters at Crease Table
    renderCreaseBattersTable(innings);

    // Current Bowler Table
    renderCurrentBowlerTable(innings);

    // This Over Delivery Bubbles & Extras Strip
    renderThisOverStrip(innings);

    // Commentary Feed
    renderCommentaryFeed(innings);

    // Full Scorecard
    renderFullScorecardTab(match);

    // Squads Tab
    renderSquadsTab(match);
  }

  function renderCreaseBattersTable(innings) {
    const tableBody = document.getElementById("liveScoreBattersTable");
    if (!tableBody) return;

    const creaseBatters = (innings.batting || []).filter(b => b.isAtCrease);
    tableBody.innerHTML = "";

    if (creaseBatters.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">No batters at crease</td></tr>`;
      return;
    }

    creaseBatters.forEach(batter => {
      const sr = batter.balls > 0 ? ((batter.runs / batter.balls) * 100).toFixed(1) : "0.0";
      const tr = document.createElement("tr");
      if (batter.isStriker) tr.className = "striker-highlight-row";

      tr.innerHTML = `
        <td>
          <strong>${batter.name}</strong>
          ${batter.isStriker ? '<span class="striker-indicator-dot" title="On Strike">*</span>' : ''}
        </td>
        <td><strong>${batter.runs}</strong></td>
        <td>${batter.balls}</td>
        <td>${batter.fours || 0}</td>
        <td>${batter.sixes || 0}</td>
        <td>${sr}</td>
      `;
      tableBody.appendChild(tr);
    });
  }

  function renderCurrentBowlerTable(innings) {
    const tableBody = document.getElementById("liveScoreBowlerTable");
    if (!tableBody) return;

    const currentBowler = (innings.bowling || []).find(b => b.isCurrentBowler) || innings.bowling[0];
    tableBody.innerHTML = "";

    if (!currentBowler) {
      tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;">No bowler assigned</td></tr>`;
      return;
    }

    const totalBowlerBalls = (currentBowler.overs * 6) + currentBowler.balls;
    const econ = totalBowlerBalls > 0 ? ((currentBowler.runs / totalBowlerBalls) * 6).toFixed(2) : "0.00";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${currentBowler.name}</strong></td>
      <td>${currentBowler.overs}.${currentBowler.balls}</td>
      <td>${currentBowler.maidens || 0}</td>
      <td>${currentBowler.runs || 0}</td>
      <td><strong>${currentBowler.wickets || 0}</strong></td>
      <td>${econ}</td>
    `;
    tableBody.appendChild(tr);
  }

  function renderThisOverStrip(innings) {
    const badge = document.getElementById("liveCurrentOverBadge");
    const extrasPill = document.getElementById("liveExtrasSummaryPill");
    const container = document.getElementById("liveRecentBallsContainer");

    if (badge) badge.textContent = `Over ${innings.overs}.${innings.balls}`;

    const ex = innings.extras || { wide: 0, noBall: 0, bye: 0, legBye: 0, total: 0 };
    if (extrasPill) {
      extrasPill.textContent = `Extras: ${ex.total || 0} (wd ${ex.wide || 0}, nb ${ex.noBall || 0}, b ${ex.bye || 0}, lb ${ex.legBye || 0})`;
    }

    if (!container) return;
    container.innerHTML = "";

    if (!innings.currentOverDeliveries || innings.currentOverDeliveries.length === 0) {
      container.innerHTML = `<span class="empty-balls-text">Over starting...</span>`;
      return;
    }

    innings.currentOverDeliveries.forEach(del => {
      const bubble = document.createElement("div");
      bubble.className = `ball-bubble ${del.typeClass || 'runs'}`;
      bubble.textContent = del.label;
      if (del.direction) bubble.title = `Shot Direction: ${del.direction}`;
      container.appendChild(bubble);
    });
  }

  function renderCommentaryFeed(innings) {
    const list = document.getElementById("liveCommentaryList");
    if (!list) return;

    list.innerHTML = "";
    const comms = innings.commentary || [];

    if (comms.length === 0) {
      list.innerHTML = `
        <div style="text-align:center;padding:24px 0;color:#64748b;font-size:12px;">
          <i class="fa-solid fa-microphone-lines" style="font-size:24px;margin-bottom:8px;display:block;"></i>
          No commentary yet. Deliveries will appear here in real-time.
        </div>
      `;
      return;
    }

    // Show most recent commentary at top
    comms.slice().reverse().forEach(item => {
      const card = document.createElement("div");
      card.className = "commentary-item-card";

      let pillClass = "four";
      if (item.event === "SIX") pillClass = "six";
      else if (item.event === "WICKET") pillClass = "wicket";
      else if (["WIDE", "NO BALL", "BYE", "LEG BYE", "PENALTY"].includes(item.event)) pillClass = "extra";

      const dirHtml = item.direction ? `<span class="comm-direction-badge"><i class="fa-solid fa-compass"></i> ${item.direction}</span>` : "";

      card.innerHTML = `
        <div class="commentary-meta-row">
          <span class="comm-over-tag">Over ${item.over}</span>
          <span class="comm-event-pill ${pillClass}">${item.badge || item.event}</span>
        </div>
        <div class="comm-desc-text">
          ${dirHtml}
          <span>${item.text}</span>
        </div>
      `;
      list.appendChild(card);
    });
  }

  let activeScorecardInningsView = "all"; // 'all', '1', '2'

  function renderFullScorecardTab(match) {
    const container = document.getElementById("liveFullScorecardContainer");
    if (!container) return;
    if (!match) match = getActiveMatch();
    if (!match || !match.innings1) {
      container.innerHTML = `<div style="text-align:center;padding:24px;color:#64748b;font-size:12px;">No active match scorecard data found.</div>`;
      return;
    }

    const inn1 = match.innings1;
    const inn2 = match.innings2;
    const currentInningIdx = match.currentInningIndex || 1;

    // Build Match Information Header
    let matchResultHtml = "";
    if (match.status === "COMPLETED" && match.result) {
      matchResultHtml = `
        <div class="scorecard-result-banner">
          <i class="fa-solid fa-trophy" style="font-size:16px;"></i>
          <div>
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.5px;opacity:0.85;">Match Finished • Result</div>
            <div style="font-size:13px;font-weight:900;">${match.result}</div>
          </div>
        </div>
      `;
    } else if (currentInningIdx === 2 && inn1 && inn2) {
      const target = inn1.totalRuns + 1;
      const needed = target - inn2.totalRuns;
      const totalBallsBowled = (inn2.overs * 6) + inn2.balls;
      const ballsRem = Math.max(0, (match.overs * 6) - totalBallsBowled);
      const rrr = ballsRem > 0 ? ((needed / ballsRem) * 6).toFixed(2) : "0.00";
      matchResultHtml = `
        <div class="scorecard-result-banner live-status">
          <i class="fa-solid fa-circle-dot" style="font-size:14px;color:#ef4444;"></i>
          <div>
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.5px;">LIVE • 2nd Innings</div>
            <div style="font-size:12px;font-weight:800;">
              ${needed <= 0 ? `Target Reached! ${inn2.battingTeam} won!` : `${inn2.battingTeam} need ${needed} runs from ${ballsRem} balls (RRR: ${rrr})`}
            </div>
          </div>
        </div>
      `;
    } else {
      matchResultHtml = `
        <div class="scorecard-result-banner live-status">
          <i class="fa-solid fa-circle-dot" style="font-size:14px;color:#ef4444;"></i>
          <div>
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.5px;">LIVE • 1st Innings</div>
            <div style="font-size:12px;font-weight:800;">${inn1.battingTeam} batting first • (${match.overs} Overs Match)</div>
          </div>
        </div>
      `;
    }

    const tossText = match.toss ? `${match.toss.winner} won the toss and elected to ${match.toss.decision.toLowerCase()} first` : "Toss information not available";

    let html = `
      <div class="scorecard-header-card">
        <div class="scorecard-meta-top">
          <span class="scorecard-tourney-badge"><i class="fa-solid fa-trophy"></i> ${match.tournament || "Cric Yuva Match"}</span>
          <span class="scorecard-venue-badge"><i class="fa-solid fa-location-dot"></i> ${match.ground || "Ground"}</span>
        </div>
        <div class="scorecard-match-title">
          <span>${match.teamA.name}</span>
          <span style="color:var(--orange);font-size:12px;">VS</span>
          <span>${match.teamB.name}</span>
          <span style="font-size:11px;color:#94a3b8;font-weight:600;margin-left:auto;">${match.overs} Ov</span>
        </div>
        <div class="scorecard-toss-info">
          <i class="fa-solid fa-coins" style="color:var(--orange);margin-right:4px;"></i> ${tossText}
        </div>
        ${matchResultHtml}
      </div>
    `;

    // Innings Tabs Selector (if Innings 2 exists)
    if (inn2) {
      html += `
        <div class="scorecard-innings-nav">
          <button type="button" class="scorecard-nav-tab ${activeScorecardInningsView === 'all' ? 'active' : ''}" data-view="all">
            <i class="fa-solid fa-list-check"></i> Full Match (Both)
          </button>
          <button type="button" class="scorecard-nav-tab ${activeScorecardInningsView === '1' ? 'active' : ''}" data-view="1">
            1st Inning (${inn1.battingTeam} ${inn1.totalRuns}/${inn1.wickets})
          </button>
          <button type="button" class="scorecard-nav-tab ${activeScorecardInningsView === '2' ? 'active' : ''}" data-view="2">
            2nd Inning (${inn2.battingTeam} ${inn2.totalRuns}/${inn2.wickets})
          </button>
        </div>
      `;
    }

    // Helper to generate scorecard for a single innings
    function buildInningsScorecardHtml(innings, inningsNumber, isCurrent) {
      if (!innings) return "";
      const totalBalls = (innings.overs * 6) + innings.balls;
      const crr = totalBalls > 0 ? ((innings.totalRuns / totalBalls) * 6).toFixed(2) : "0.00";
      const ext = innings.extras || { wide: 0, noBall: 0, bye: 0, legBye: 0, penalty: 0, total: 0 };

      let innHtml = `
        <div class="scorecard-innings-box">
          <div class="scorecard-innings-title-row">
            <div class="scorecard-team-heading">
              <span style="background:var(--orange);color:#fff;font-size:10px;padding:2px 6px;border-radius:4px;font-weight:900;">${inningsNumber === 1 ? '1st INNING' : '2nd INNING'}</span>
              <span>${innings.battingTeam}</span>
            </div>
            <div class="scorecard-team-total">
              ${innings.totalRuns}/${innings.wickets} <span style="font-size:11px;color:#94a3b8;font-weight:700;">(${innings.overs}.${innings.balls}/${match.overs} Ov)</span>
            </div>
          </div>

          <!-- BATTING TABLE -->
          <div class="scorecard-section-label">
            <i class="fa-solid fa-baseball-bat-ball"></i> Batting Card
          </div>
          <div class="scorecard-table-wrapper">
            <table class="scorecard-full-table">
              <thead>
                <tr>
                  <th>Batter</th>
                  <th>R</th>
                  <th>B</th>
                  <th>4s</th>
                  <th>6s</th>
                  <th>SR</th>
                </tr>
              </thead>
              <tbody>
      `;

      (innings.batting || []).forEach(b => {
        const sr = b.balls > 0 ? ((b.runs / b.balls) * 100).toFixed(1) : "0.0";
        let statusBadge = "";
        let rowClass = "";

        if (b.isOut) {
          statusBadge = `<div class="batter-dismissal out">${b.dismissal || 'Out'}</div>`;
        } else if (b.isAtCrease && isCurrent) {
          rowClass = "active-batter-row";
          if (b.isStriker) {
            statusBadge = `<div class="batter-dismissal not-out"><span class="active-crease-tag striker">On Strike *</span> not out</div>`;
          } else {
            statusBadge = `<div class="batter-dismissal not-out"><span class="active-crease-tag non-striker">Batting</span> not out</div>`;
          }
        } else if (b.balls > 0 || b.runs > 0) {
          statusBadge = `<div class="batter-dismissal not-out">not out *</div>`;
        } else {
          statusBadge = `<div class="batter-dismissal yet-to-bat">yet to bat</div>`;
        }

        innHtml += `
          <tr class="${rowClass}">
            <td class="batter-name-cell">
              <div class="batter-title">
                ${b.name}
                ${b.role && b.role !== 'Player' ? `<span style="font-size:9px;color:#94a3b8;font-weight:normal;">[${b.role}]</span>` : ''}
              </div>
              ${statusBadge}
            </td>
            <td><strong style="color:${b.runs >= 50 ? '#fbbf24' : '#fff'};font-size:12px;">${b.runs}</strong></td>
            <td>${b.balls}</td>
            <td>${b.fours || 0}</td>
            <td>${b.sixes || 0}</td>
            <td>${sr}</td>
          </tr>
        `;
      });

      innHtml += `
              </tbody>
            </table>
          </div>

          <!-- EXTRAS ROW -->
          <div class="scorecard-extras-row">
            <div>
              <span class="scorecard-extras-label">Extras: </span>
              <span class="scorecard-extras-breakdown">(b ${ext.bye || 0}, lb ${ext.legBye || 0}, w ${ext.wide || 0}, nb ${ext.noBall || 0}, p ${ext.penalty || 0})</span>
            </div>
            <div class="scorecard-extras-val">${ext.total || 0}</div>
          </div>

          <!-- TOTAL & RUN RATE ROW -->
          <div class="scorecard-total-row">
            <div>
              <span>TOTAL </span>
              <span style="font-size:10px;color:#94a3b8;font-weight:normal;">(${innings.overs}.${innings.balls} Ov, CRR: ${crr})</span>
            </div>
            <div class="scorecard-total-score">${innings.totalRuns}/${innings.wickets}</div>
          </div>
      `;

      // Did Not Bat Players
      const didNotBat = (innings.batting || []).filter(b => !b.isOut && !b.isAtCrease && b.balls === 0);
      if (didNotBat.length > 0) {
        innHtml += `
          <div class="scorecard-did-not-bat">
            <span style="font-weight:700;color:#94a3b8;">Yet to bat: </span>
            <span class="scorecard-dnb-names">${didNotBat.map(p => p.name).join(", ")}</span>
          </div>
        `;
      }

      // Fall of Wickets (FOW)
      const fows = innings.fallOfWickets || [];
      innHtml += `
        <div class="scorecard-fow-box">
          <div class="scorecard-fow-header"><i class="fa-solid fa-arrow-down-wide-short"></i> Fall of Wickets</div>
          <div class="scorecard-fow-list">
      `;
      if (fows.length === 0) {
        innHtml += `<span style="color:#64748b;font-size:10px;">No wickets have fallen yet.</span>`;
      } else {
        fows.forEach(f => {
          innHtml += `<span class="scorecard-fow-item"><strong>${f.wicketNum}-${f.score}</strong> (${f.batter}, ${f.over} ov)</span>`;
        });
      }
      innHtml += `
          </div>
        </div>
      `;

      // BOWLING TABLE
      innHtml += `
        <div class="scorecard-section-label" style="color:#38bdf8;">
          <i class="fa-solid fa-bullseye"></i> Bowling Card (${innings.bowlingTeam})
        </div>
        <div class="scorecard-table-wrapper">
          <table class="scorecard-full-table">
            <thead>
              <tr>
                <th>Bowler</th>
                <th>O</th>
                <th>M</th>
                <th>R</th>
                <th>W</th>
                <th>ECON</th>
              </tr>
            </thead>
            <tbody>
      `;

      const bowlersToShow = (innings.bowling || []).filter(b => b.overs > 0 || b.balls > 0 || (isCurrent && b.isCurrentBowler));
      if (bowlersToShow.length === 0) {
        innHtml += `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:12px;">No bowling stats recorded yet.</td></tr>`;
      } else {
        bowlersToShow.forEach(b => {
          const bTotalDeliveries = (b.overs * 6) + b.balls;
          const econ = bTotalDeliveries > 0 ? ((b.runs / bTotalDeliveries) * 6).toFixed(2) : "0.00";
          const isBowlerActive = isCurrent && b.isCurrentBowler;
          const bRowClass = isBowlerActive ? "active-bowler-row" : "";

          innHtml += `
            <tr class="${bRowClass}">
              <td>
                <div class="batter-title">
                  ${b.name}
                  ${isBowlerActive ? '<span style="color:var(--orange);font-size:10px;font-weight:900;margin-left:4px;">* 🎯</span>' : ''}
                </div>
                <div style="font-size:9px;color:#64748b;">${b.role || 'Bowler'}</div>
              </td>
              <td>${b.overs}.${b.balls}</td>
              <td>${b.maidens || 0}</td>
              <td>${b.runs || 0}</td>
              <td><strong style="color:${b.wickets >= 3 ? '#fbbf24' : '#38bdf8'};font-size:12px;">${b.wickets || 0}</strong></td>
              <td>${econ}</td>
            </tr>
          `;
        });
      }

      innHtml += `
            </tbody>
          </table>
        </div>
      </div>
      `;

      return innHtml;
    }

    // Render Innings based on selected tab
    if (activeScorecardInningsView === "1" || !inn2) {
      html += buildInningsScorecardHtml(inn1, 1, currentInningIdx === 1);
    } else if (activeScorecardInningsView === "2" && inn2) {
      html += buildInningsScorecardHtml(inn2, 2, currentInningIdx === 2);
    } else {
      // Both Innings View
      html += buildInningsScorecardHtml(inn1, 1, currentInningIdx === 1);
      if (inn2) {
        html += buildInningsScorecardHtml(inn2, 2, currentInningIdx === 2);
      }
    }

    container.innerHTML = html;

    // Attach Event Listeners to Innings Nav Tabs
    container.querySelectorAll(".scorecard-nav-tab").forEach(tabBtn => {
      tabBtn.addEventListener("click", function () {
        activeScorecardInningsView = tabBtn.dataset.view;
        renderFullScorecardTab(match);
      });
    });
  }

  function renderSquadsTab(match) {
    const squadAName = document.getElementById("liveSummaryTeamAName");
    const squadBName = document.getElementById("liveSummaryTeamBName");
    const squadAPlayers = document.getElementById("liveSummaryTeamAPlayers");
    const squadBPlayers = document.getElementById("liveSummaryTeamBPlayers");

    if (squadAName) squadAName.textContent = `${match.teamA.name} (${match.teamA.playingXi?.length || 11})`;
    if (squadBName) squadBName.textContent = `${match.teamB.name} (${match.teamB.playingXi?.length || 11})`;

    if (squadAPlayers && match.teamA.playingXi) {
      squadAPlayers.innerHTML = "";
      match.teamA.playingXi.forEach(p => {
        const li = document.createElement("li");
        li.textContent = `• ${p.name} ${p.isCaptain ? '(C)' : p.isViceCaptain ? '(VC)' : ''} [${p.role}]`;
        squadAPlayers.appendChild(li);
      });
    }

    if (squadBPlayers && match.teamB.playingXi) {
      squadBPlayers.innerHTML = "";
      match.teamB.playingXi.forEach(p => {
        const li = document.createElement("li");
        li.textContent = `• ${p.name} ${p.isCaptain ? '(C)' : p.isViceCaptain ? '(VC)' : ''} [${p.role}]`;
        squadBPlayers.appendChild(li);
      });
    }
  }

  // ==========================================
  // SCORING LOGIC & CRICKET DELIVERY ENGINE
  // ==========================================

  let pendingBoundary = null; // Stores { runs: 4 or 6, direction: "Cover" }

  function handleRunDelivery(runsScored, direction = "") {
    const match = getActiveMatch();
    if (!match) return;

    const innings = getCurrentInnings(match);
    if (!innings) return;

    // Save snapshot before changes
    saveMatchHistorySnapshot(match);

    const striker = innings.batting.find(b => b.isAtCrease && b.isStriker);
    const bowler = innings.bowling.find(b => b.isCurrentBowler) || innings.bowling[0];

    if (!striker || !bowler) {
      alert("Please ensure striker and bowler are assigned.");
      return;
    }

    // 1. Update Runs
    innings.totalRuns += runsScored;
    striker.runs += runsScored;
    striker.balls += 1;
    if (runsScored === 4) striker.fours = (striker.fours || 0) + 1;
    if (runsScored === 6) striker.sixes = (striker.sixes || 0) + 1;

    bowler.runs += runsScored;
    innings.balls += 1;
    bowler.balls += 1;

    // 2. Add Delivery Bubble & Commentary
    const overCoord = `${innings.overs}.${innings.balls}`;
    let label = `${runsScored}`;
    let typeClass = runsScored === 0 ? "dot" : runsScored === 4 ? "four" : runsScored === 6 ? "six" : "runs";
    let eventName = runsScored === 0 ? "DOT BALL" : runsScored === 4 ? "FOUR" : runsScored === 6 ? "SIX" : `${runsScored} RUNS`;

    innings.currentOverDeliveries.push({
      label: label,
      typeClass: typeClass,
      runs: runsScored,
      direction: direction,
      ballNumber: innings.balls
    });

    let commText = "";
    if (runsScored === 0) {
      commText = `${bowler.name} to ${striker.name}, no run, solid defensive shot.`;
    } else if (runsScored === 4) {
      const dirText = direction ? ` through ${direction}` : "";
      commText = `🏏 FOUR! ${striker.name} cracks a crisp boundary${dirText} off ${bowler.name}!`;
    } else if (runsScored === 6) {
      const dirText = direction ? ` over ${direction}` : "";
      commText = `🚀 SIX! Massive hit! ${striker.name} lofts it high and handsome${dirText} into the stands!`;
    } else {
      commText = `${bowler.name} to ${striker.name}, ${runsScored} run${runsScored > 1 ? 's' : ''} taken with good running between wickets.`;
    }

    innings.commentary.push({
      over: overCoord,
      event: eventName,
      badge: runsScored === 0 ? "•" : `${runsScored}`,
      text: commText,
      direction: direction,
      runs: runsScored
    });

    // 3. Strike Rotation on Odd Runs (1, 3, 5)
    if (runsScored % 2 !== 0) {
      rotateStrike(innings);
    }

    // 4. Check Over Completion (6 Legal Balls)
    if (innings.balls >= 6) {
      completeOver(innings, bowler, match);
    }

    // 5. Check Innings Target / Completion
    checkInningsCompletionStatus(match, innings);

    // 6. Save & Update UI
    saveActiveMatchState(match);
    renderLiveScoringPage(match);
  }

  function rotateStrike(innings) {
    const creaseBatters = innings.batting.filter(b => b.isAtCrease);
    if (creaseBatters.length === 2) {
      creaseBatters.forEach(b => {
        b.isStriker = !b.isStriker;
      });
    }
  }

  function completeOver(innings, bowler, match) {
    innings.overs += 1;
    innings.balls = 0;
    bowler.overs += 1;
    bowler.balls = 0;
    bowler.lastOverBowled = innings.overs;

    // Check for Maiden Over (0 runs scored from bowler this over)
    const runsThisOver = innings.currentOverDeliveries.reduce((sum, d) => sum + (d.runs || 0), 0);
    if (runsThisOver === 0 && innings.currentOverDeliveries.length === 6) {
      bowler.maidens = (bowler.maidens || 0) + 1;
    }

    // End of Over: Strike automatically swaps
    rotateStrike(innings);

    // Over Commentary Summary
    innings.commentary.push({
      over: `${innings.overs}.0`,
      event: "END OF OVER",
      badge: "OV",
      text: `End of Over ${innings.overs} • Score: ${innings.totalRuns}/${innings.wickets} • (${bowler.name}: ${bowler.overs}-${bowler.maidens}-${bowler.runs}-${bowler.wickets})`
    });

    // Clear current over strip
    innings.currentOverDeliveries = [];

    // Prompt for Bowler Change if innings not finished
    if (innings.overs < match.overs && innings.wickets < 10) {
      setTimeout(() => {
        openChangeBowlerModal();
      }, 500);
    }
  }

  // ==========================================
  // MATCH FLOW: INNINGS COMPLETION, BREAK & RESULTS
  // ==========================================

  function checkInningsCompletionStatus(match, innings) {
    if (!match || !innings) return;
    const maxOvers = match.overs;
    const isAllOut = innings.wickets >= (match.isSuperOver ? 2 : 10);
    const isOversFinished = innings.overs >= maxOvers;

    // SUPER OVER 1ST INNINGS
    if (match.isSuperOver && match.currentInningIndex === 1) {
      if (isAllOut || isOversFinished) {
        showInningsBreakModal(match);
      }
      return;
    }

    // SUPER OVER 2ND INNINGS
    if (match.isSuperOver && match.currentInningIndex === 2) {
      const soTarget = (match.innings1?.totalRuns || 0) + 1;
      if (innings.totalRuns >= soTarget) {
        const wktsRem = Math.max(0, 2 - innings.wickets);
        const winResult = `${innings.battingTeam} won the Super Over by ${wktsRem} wicket${wktsRem === 1 ? '' : 's'}!`;
        match.status = "COMPLETED";
        match.result = winResult;
        saveActiveMatchState(match);
        renderLiveScoringPage(match);
        showFinalMatchHub(match, winResult);
      } else if (isAllOut || isOversFinished) {
        let winResult = "";
        if (innings.totalRuns === match.innings1.totalRuns) {
          // Boundary countback tie-breaker
          const fours1 = (match.innings1.batting || []).reduce((s, b) => s + (b.fours || 0), 0);
          const sixes1 = (match.innings1.batting || []).reduce((s, b) => s + (b.sixes || 0), 0);
          const fours2 = (innings.batting || []).reduce((s, b) => s + (b.fours || 0), 0);
          const sixes2 = (innings.batting || []).reduce((s, b) => s + (b.sixes || 0), 0);
          const boundaries1 = fours1 + sixes1;
          const boundaries2 = fours2 + sixes2;

          if (boundaries2 > boundaries1) {
            winResult = `${innings.battingTeam} won Super Over on Boundary Countback (${boundaries2} vs ${boundaries1})!`;
          } else if (boundaries1 > boundaries2) {
            winResult = `${match.innings1.battingTeam} won Super Over on Boundary Countback (${boundaries1} vs ${boundaries2})!`;
          } else {
            winResult = `Super Over Tied! Joint Winners!`;
          }
        } else {
          const margin = match.innings1.totalRuns - innings.totalRuns;
          winResult = `${match.innings1.battingTeam} won the Super Over by ${margin} run${margin === 1 ? '' : 's'}!`;
        }

        match.status = "COMPLETED";
        match.result = winResult;
        saveActiveMatchState(match);
        renderLiveScoringPage(match);
        showFinalMatchHub(match, winResult);
      }
      return;
    }

    // REGULAR 1ST INNINGS COMPLETION
    if (match.currentInningIndex === 1) {
      if (isAllOut || isOversFinished) {
        showInningsBreakModal(match);
      }
    } 
    // REGULAR 2ND INNINGS COMPLETION
    else if (match.currentInningIndex === 2) {
      const target = (match.innings1?.totalRuns || 0) + 1;
      
      // Target Achieved by Chasing Team
      if (innings.totalRuns >= target) {
        const wktsRem = Math.max(0, 10 - innings.wickets);
        const totalBallsBowled = (innings.overs * 6) + innings.balls;
        const ballsRem = Math.max(0, (match.overs * 6) - totalBallsBowled);
        const winResult = `${innings.battingTeam} won by ${wktsRem} wicket${wktsRem === 1 ? '' : 's'}${ballsRem > 0 ? ` (${ballsRem} balls remaining)` : ''}`;
        
        match.status = "COMPLETED";
        match.result = winResult;
        saveActiveMatchState(match);
        renderLiveScoringPage(match);
        showFinalMatchHub(match, winResult);
      } 
      // Chasing Team All Out or Overs Finished
      else if (isAllOut || isOversFinished) {
        const margin = target - innings.totalRuns - 1;
        let winResult = "";

        if (margin === 0) {
          winResult = "Match Tied";
          match.status = "TIED";
          match.result = winResult;
          saveActiveMatchState(match);
          renderLiveScoringPage(match);
          // Show Super Over prompt or option
          openSuperOverModal(match);
        } else {
          winResult = `${match.innings1.battingTeam} won by ${margin} run${margin === 1 ? '' : 's'}`;
          match.status = "COMPLETED";
          match.result = winResult;
          saveActiveMatchState(match);
          renderLiveScoringPage(match);
          showFinalMatchHub(match, winResult);
        }
      }
    }
  }

  // ----------------------------------------------------
  // 1. INNINGS BREAK MODAL
  // ----------------------------------------------------

  function showInningsBreakModal(match) {
    if (!match) match = getActiveMatch();
    if (!match || !match.innings1) return;

    const modal = document.getElementById("inningsBreakModal");
    const inn1 = match.innings1;
    const nextBattingTeam = inn1.bowlingTeam;
    const target = inn1.totalRuns + 1;
    const totalDeliveries = (inn1.overs * 6) + inn1.balls;
    const crr = totalDeliveries > 0 ? ((inn1.totalRuns / totalDeliveries) * 6).toFixed(2) : "0.00";
    const rrr = match.overs > 0 ? (target / match.overs).toFixed(2) : "0.00";

    // Set 1st Innings Data
    const teamTitle = document.getElementById("break1stInningsTeam");
    const scoreElem = document.getElementById("break1stInningsScore");
    const oversElem = document.getElementById("break1stInningsOvers");
    const crrElem = document.getElementById("break1stInningsCrr");

    if (teamTitle) teamTitle.textContent = `${inn1.battingTeam} Batting Summary (${match.isSuperOver ? 'Super Over' : '1st Innings'})`;
    if (scoreElem) scoreElem.textContent = `${inn1.totalRuns}/${inn1.wickets}`;
    if (oversElem) oversElem.textContent = `(${inn1.overs}.${inn1.balls} / ${match.overs} Ov)`;
    if (crrElem) crrElem.textContent = `CRR: ${crr}`;

    // Top Batsman in 1st Innings
    const batters = [...(inn1.batting || [])].sort((a, b) => b.runs - a.runs);
    const topBatter = batters[0] || { name: "Batter", runs: 0, balls: 0, fours: 0, sixes: 0 };
    const topBatterName = document.getElementById("breakTopBatterName");
    const topBatterStat = document.getElementById("breakTopBatterStat");
    if (topBatterName) topBatterName.textContent = topBatter.name;
    if (topBatterStat) topBatterStat.textContent = `${topBatter.runs} (${topBatter.balls}b, ${topBatter.fours || 0}x4, ${topBatter.sixes || 0}x6)`;

    // Best Bowler in 1st Innings
    const bowlers = [...(inn1.bowling || [])].filter(b => b.overs > 0 || b.balls > 0).sort((a, b) => {
      if (b.wickets !== a.wickets) return b.wickets - a.wickets;
      return a.runs - b.runs;
    });
    const bestBowler = bowlers[0] || { name: "Bowler", wickets: 0, runs: 0, overs: 0, balls: 0 };
    const topBowlerName = document.getElementById("breakTopBowlerName");
    const topBowlerStat = document.getElementById("breakTopBowlerStat");
    if (topBowlerName) topBowlerName.textContent = bestBowler.name;
    if (topBowlerStat) topBowlerStat.textContent = `${bestBowler.wickets}/${bestBowler.runs} (${bestBowler.overs}.${bestBowler.balls} ov)`;

    // Target Equation
    const targetRuns = document.getElementById("breakTargetRuns");
    const targetEquation = document.getElementById("breakTargetEquation");
    const chasingTeam = document.getElementById("breakChasingTeam");

    if (targetRuns) targetRuns.textContent = `Target: ${target} Runs`;
    if (chasingTeam) chasingTeam.textContent = nextBattingTeam;
    if (targetEquation) {
      targetEquation.innerHTML = `<strong>${nextBattingTeam}</strong> need <strong>${target} runs</strong> in ${match.overs}.0 overs (Required Run Rate: ${rrr} RPO)`;
    }

    if (modal) modal.style.display = "flex";
  }

  // ----------------------------------------------------
  // 2. SECOND INNINGS OPENERS & START ENGINE
  // ----------------------------------------------------

  function open2ndInningsOpenersModal(match) {
    if (!match) match = getActiveMatch();
    if (!match || !match.innings1) return;

    const modal = document.getElementById("secondInningsOpenersModal");
    const battingSecondTeam = match.innings1.bowlingTeam;
    const bowlingSecondTeam = match.innings1.battingTeam;

    const battingSecondXi = battingSecondTeam === match.teamA.name ? match.teamA.playingXi : match.teamB.playingXi;
    const bowlingSecondXi = bowlingSecondTeam === match.teamA.name ? match.teamA.playingXi : match.teamB.playingXi;

    const selectStriker = document.getElementById("select2ndStriker");
    const selectNonStriker = document.getElementById("select2ndNonStriker");
    const selectBowler = document.getElementById("select2ndBowler");
    const hint = document.getElementById("secondInningsBattingHint");

    if (hint) {
      hint.innerHTML = `Chasing Team: <strong style="color:var(--orange);">${battingSecondTeam}</strong> • Target: <strong>${match.innings1.totalRuns + 1}</strong>`;
    }

    // Populate Batsmen
    if (selectStriker && selectNonStriker) {
      selectStriker.innerHTML = "";
      selectNonStriker.innerHTML = "";
      (battingSecondXi || []).forEach((p, idx) => {
        const opt1 = new Option(`${p.name} (${p.role || 'Player'})`, p.name);
        const opt2 = new Option(`${p.name} (${p.role || 'Player'})`, p.name);
        selectStriker.add(opt1);
        selectNonStriker.add(opt2);
      });
      if (selectStriker.options.length > 0) selectStriker.selectedIndex = 0;
      if (selectNonStriker.options.length > 1) selectNonStriker.selectedIndex = 1;
    }

    // Populate Bowler
    if (selectBowler) {
      selectBowler.innerHTML = "";
      (bowlingSecondXi || []).forEach(p => {
        const opt = new Option(`${p.name} (${p.role || 'Bowler'})`, p.name);
        selectBowler.add(opt);
      });
      const bowlerIdx = (bowlingSecondXi || []).findIndex(p => p.role === "Bowler");
      if (bowlerIdx >= 0) selectBowler.selectedIndex = bowlerIdx;
    }

    if (modal) modal.style.display = "flex";
  }

  function startSecondInnings(match, customStriker, customNonStriker, customBowler) {
    if (!match) match = getActiveMatch();
    if (!match || !match.innings1) return;

    const battingSecondTeam = match.innings1.bowlingTeam;
    const bowlingSecondTeam = match.innings1.battingTeam;

    const battingSecondXi = battingSecondTeam === match.teamA.name ? match.teamA.playingXi : match.teamB.playingXi;
    const bowlingSecondXi = bowlingSecondTeam === match.teamA.name ? match.teamA.playingXi : match.teamB.playingXi;

    match.currentInningIndex = 2;
    match.innings2 = createInningsStructure(battingSecondTeam, bowlingSecondTeam, battingSecondXi, bowlingSecondXi);

    // Apply custom striker & non-striker if provided
    if (customStriker && customNonStriker) {
      match.innings2.batting.forEach(b => {
        if (b.name === customStriker) {
          b.isAtCrease = true;
          b.isStriker = true;
        } else if (b.name === customNonStriker) {
          b.isAtCrease = true;
          b.isStriker = false;
        } else {
          b.isAtCrease = false;
          b.isStriker = false;
        }
      });
    }

    // Apply custom opening bowler if provided
    if (customBowler) {
      match.innings2.bowling.forEach(b => {
        b.isCurrentBowler = (b.name === customBowler);
      });
    }

    saveActiveMatchState(match);
    renderLiveScoringPage(match);
    showToast(`2nd Innings Started! ${battingSecondTeam} chasing ${match.innings1.totalRuns + 1} runs.`);
  }

  // ----------------------------------------------------
  // 3. MATCH AWARDS CALCULATION
  // ----------------------------------------------------

  function calculateMatchAwards(match) {
    if (!match) return null;
    const playerStats = {};

    function recordBatter(b, teamName) {
      if (!b || !b.name) return;
      if (!playerStats[b.name]) {
        playerStats[b.name] = { name: b.name, team: teamName, runs: 0, balls: 0, fours: 0, sixes: 0, wickets: 0, runsConceded: 0, ballsBowled: 0, maidens: 0 };
      }
      playerStats[b.name].runs += (b.runs || 0);
      playerStats[b.name].balls += (b.balls || 0);
      playerStats[b.name].fours += (b.fours || 0);
      playerStats[b.name].sixes += (b.sixes || 0);
    }

    function recordBowler(bw, teamName) {
      if (!bw || !bw.name) return;
      if (!playerStats[bw.name]) {
        playerStats[bw.name] = { name: bw.name, team: teamName, runs: 0, balls: 0, fours: 0, sixes: 0, wickets: 0, runsConceded: 0, ballsBowled: 0, maidens: 0 };
      }
      playerStats[bw.name].wickets += (bw.wickets || 0);
      playerStats[bw.name].runsConceded += (bw.runs || 0);
      playerStats[bw.name].ballsBowled += ((bw.overs || 0) * 6 + (bw.balls || 0));
      playerStats[bw.name].maidens += (bw.maidens || 0);
    }

    // Scan Innings 1
    if (match.innings1) {
      (match.innings1.batting || []).forEach(b => recordBatter(b, match.innings1.battingTeam));
      (match.innings1.bowling || []).forEach(bw => recordBowler(bw, match.innings1.bowlingTeam));
    }

    // Scan Innings 2
    if (match.innings2) {
      (match.innings2.batting || []).forEach(b => recordBatter(b, match.innings2.battingTeam));
      (match.innings2.bowling || []).forEach(bw => recordBowler(bw, match.innings2.bowlingTeam));
    }

    const playersList = Object.values(playerStats);
    if (playersList.length === 0) return null;

    // Best Batsman: Highest runs, tie-breaker boundaries
    const sortedBatters = [...playersList].sort((a, b) => {
      if (b.runs !== a.runs) return b.runs - a.runs;
      return (b.fours + b.sixes) - (a.fours + a.sixes);
    });
    const bestBatter = sortedBatters[0] || { name: "Top Batter", team: match.teamA.name, runs: 0, balls: 0 };

    // Best Bowler: Most wickets, tie-breaker lowest runs conceded
    const sortedBowlers = [...playersList].filter(p => p.ballsBowled > 0).sort((a, b) => {
      if (b.wickets !== a.wickets) return b.wickets - a.wickets;
      if (a.runsConceded !== b.runsConceded) return a.runsConceded - b.runsConceded;
      return b.maidens - a.maidens;
    });
    const bestBowler = sortedBowlers[0] || sortedBatters[0] || { name: "Top Bowler", team: match.teamB.name, wickets: 0, runsConceded: 0 };

    // Player of the Match: Impact formula
    const winningTeam = match.result && match.result.includes("won") ? (match.result.includes(match.teamA.name) ? match.teamA.name : match.teamB.name) : "";
    const scoredPlayers = playersList.map(p => {
      let impact = (p.runs * 1) + (p.sixes * 2.5) + (p.fours * 1.5) + (p.wickets * 25) + (p.maidens * 12);
      if (p.balls > 0 && (p.runs / p.balls) >= 1.5 && p.runs >= 20) impact += 10;
      if (p.ballsBowled >= 6 && (p.runsConceded / (p.ballsBowled / 6)) <= 6.0) impact += 10;
      if (winningTeam && p.team === winningTeam) impact += 12;
      return { ...p, impact };
    });

    scoredPlayers.sort((a, b) => b.impact - a.impact);
    const potm = scoredPlayers[0] || bestBatter;

    return { potm, bestBatter, bestBowler };
  }

  // ----------------------------------------------------
  // 4. FINAL MATCH PAGE & HUB
  // ----------------------------------------------------

  function showFinalMatchHub(match, resultText) {
    if (!match) match = getActiveMatch();
    if (!match) return;

    const modal = document.getElementById("finalMatchModal");
    const tourneyBadge = document.getElementById("finalTourneyBadge");
    const headerTitle = document.getElementById("finalMatchHeaderTitle");
    const bannerText = document.getElementById("finalResultBannerText");
    const venueDate = document.getElementById("finalMatchVenueDate");

    if (tourneyBadge) tourneyBadge.textContent = match.tournament || "Cric Yuva Match";
    if (headerTitle) headerTitle.innerHTML = `<i class="fa-solid fa-trophy text-orange"></i> Match Concluded`;
    if (bannerText) bannerText.textContent = resultText || match.result || "Match Completed";
    if (venueDate) venueDate.textContent = `${match.ground} • ${match.overs} Overs Match`;

    // 1st & 2nd Innings Summaries
    const inn1Row = document.getElementById("finalInn1Summary");
    const inn2Row = document.getElementById("finalInn2Summary");

    if (inn1Row && match.innings1) {
      inn1Row.innerHTML = `
        <span class="final-inn-team">${match.innings1.battingTeam}</span>
        <span class="final-inn-score">${match.innings1.totalRuns}/${match.innings1.wickets} <span style="font-size:10px;color:#94a3b8;">(${match.innings1.overs}.${match.innings1.balls} Ov)</span></span>
      `;
    }
    if (inn2Row && match.innings2) {
      inn2Row.innerHTML = `
        <span class="final-inn-team">${match.innings2.battingTeam}</span>
        <span class="final-inn-score">${match.innings2.totalRuns}/${match.innings2.wickets} <span style="font-size:10px;color:#94a3b8;">(${match.innings2.overs}.${match.innings2.balls} Ov)</span></span>
      `;
    }

    // Compute Awards
    const awards = calculateMatchAwards(match);
    if (awards) {
      const potmName = document.getElementById("potmWinnerName");
      const potmTeam = document.getElementById("potmWinnerTeam");
      const potmStat = document.getElementById("potmWinnerStat");

      if (potmName) potmName.textContent = awards.potm.name;
      if (potmTeam) potmTeam.textContent = awards.potm.team;
      if (potmStat) {
        const potmStatsList = [];
        if (awards.potm.runs > 0) potmStatsList.push(`${awards.potm.runs} runs (${awards.potm.balls}b)`);
        if (awards.potm.wickets > 0) potmStatsList.push(`${awards.potm.wickets} wkts`);
        potmStat.textContent = potmStatsList.join(" & ") || "Top Impact Match Performer";
      }

      const bestBatName = document.getElementById("bestBatterName");
      const bestBatTeam = document.getElementById("bestBatterTeam");
      const bestBatStat = document.getElementById("bestBatterStat");
      if (bestBatName) bestBatName.textContent = awards.bestBatter.name;
      if (bestBatTeam) bestBatTeam.textContent = awards.bestBatter.team;
      if (bestBatStat) bestBatStat.textContent = `${awards.bestBatter.runs} runs (${awards.bestBatter.balls}b, ${awards.bestBatter.fours}x4, ${awards.bestBatter.sixes}x6)`;

      const bestBowlName = document.getElementById("bestBowlerName");
      const bestBowlTeam = document.getElementById("bestBowlerTeam");
      const bestBowlStat = document.getElementById("bestBowlerStat");
      if (bestBowlName) bestBowlName.textContent = awards.bestBowler.name;
      if (bestBowlTeam) bestBowlTeam.textContent = awards.bestBowler.team;
      if (bestBowlStat) {
        const oversFloat = (awards.bestBowler.ballsBowled / 6).toFixed(1);
        bestBowlStat.textContent = `${awards.bestBowler.wickets}/${awards.bestBowler.runsConceded} (${oversFloat} ov)`;
      }
    }

    // Automatically save completed match to Match History in localStorage
    try {
      saveMatchToHistoryStorage(match);
    } catch (e) {
      console.error("Auto-save to history failed:", e);
    }

    if (modal) modal.style.display = "flex";
  }

  // ----------------------------------------------------
  // 5. SUPER OVER SETUP & ENGINE
  // ----------------------------------------------------

  function openSuperOverModal(match) {
    if (!match) match = getActiveMatch();
    const modal = document.getElementById("superOverModal");
    const select = document.getElementById("selectSuperOverBattingFirst");
    if (select && match) {
      select.innerHTML = "";
      select.add(new Option(match.teamA.name, match.teamA.name));
      select.add(new Option(match.teamB.name, match.teamB.name));
    }
    if (modal) modal.style.display = "flex";
  }

  function launchSuperOver(match, battingFirstTeam) {
    if (!match) match = getActiveMatch();
    if (!match) return;

    const team1Name = battingFirstTeam || match.teamA.name;
    const team2Name = team1Name === match.teamA.name ? match.teamB.name : match.teamA.name;

    const xi1 = team1Name === match.teamA.name ? match.teamA.playingXi : match.teamB.playingXi;
    const xi2 = team2Name === match.teamA.name ? match.teamA.playingXi : match.teamB.playingXi;

    // Backup regular match innings
    match.regularInnings1 = match.innings1;
    match.regularInnings2 = match.innings2;

    match.isSuperOver = true;
    match.overs = 1; // 1 Over Super Over
    match.currentInningIndex = 1;
    match.innings1 = createInningsStructure(team1Name, team2Name, xi1, xi2);
    match.innings2 = null;
    match.status = "LIVE";
    match.result = "Super Over in Progress";

    saveActiveMatchState(match);
    renderLiveScoringPage(match);
    showToast(`⚡ Super Over Initialized! 1 Over • Max 2 Wickets.`);
  }

  // ----------------------------------------------------
  // 6. TOAST NOTIFICATIONS HELPER
  // ----------------------------------------------------

  function showToast(msg) {
    const toast = document.getElementById("cricYuvaToast");
    if (!toast) return;
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-orange"></i> <span>${msg}</span>`;
    toast.style.display = "flex";
    setTimeout(() => {
      toast.style.display = "none";
    }, 3200);
  }

  // ----------------------------------------------------
  // 7. EVENT LISTENERS FOR MATCH FLOW MODALS & BUTTONS
  // ----------------------------------------------------

  // Innings Break Modal Controls
  const inningsBreakCloseBtn = document.getElementById("inningsBreakCloseBtn");
  if (inningsBreakCloseBtn) {
    inningsBreakCloseBtn.addEventListener("click", () => {
      document.getElementById("inningsBreakModal").style.display = "none";
    });
  }

  const btnStartSecondInningsAction = document.getElementById("btnStartSecondInningsAction");
  if (btnStartSecondInningsAction) {
    btnStartSecondInningsAction.addEventListener("click", () => {
      document.getElementById("inningsBreakModal").style.display = "none";
      const match = getActiveMatch();
      if (match && match.isSuperOver && match.currentInningIndex === 1) {
        startSecondInnings(match);
      } else {
        open2ndInningsOpenersModal(match);
      }
    });
  }

  const btnView1stInningsScorecard = document.getElementById("btnView1stInningsScorecard");
  if (btnView1stInningsScorecard) {
    btnView1stInningsScorecard.addEventListener("click", () => {
      document.getElementById("inningsBreakModal").style.display = "none";
      const tabScorecard = document.getElementById("tabLiveScorecard");
      if (tabScorecard) tabScorecard.click();
    });
  }

  // 2nd Innings Openers Form Submit
  const secondOpenersForm = document.getElementById("secondOpenersForm");
  if (secondOpenersForm) {
    secondOpenersForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const striker = document.getElementById("select2ndStriker")?.value;
      const nonStriker = document.getElementById("select2ndNonStriker")?.value;
      const bowler = document.getElementById("select2ndBowler")?.value;

      if (striker && nonStriker && striker === nonStriker) {
        alert("Striker and Non-Striker cannot be the same player!");
        return;
      }

      document.getElementById("secondInningsOpenersModal").style.display = "none";
      startSecondInnings(getActiveMatch(), striker, nonStriker, bowler);
    });
  }

  const secondOpenersCloseBtn = document.getElementById("secondOpenersCloseBtn");
  if (secondOpenersCloseBtn) {
    secondOpenersCloseBtn.addEventListener("click", () => {
      document.getElementById("secondInningsOpenersModal").style.display = "none";
    });
  }

  // Super Over Controls
  const superOverCloseBtn = document.getElementById("superOverCloseBtn");
  if (superOverCloseBtn) {
    superOverCloseBtn.addEventListener("click", () => {
      document.getElementById("superOverModal").style.display = "none";
    });
  }

  const btnLaunchSuperOver = document.getElementById("btnLaunchSuperOver");
  if (btnLaunchSuperOver) {
    btnLaunchSuperOver.addEventListener("click", () => {
      const battingFirst = document.getElementById("selectSuperOverBattingFirst")?.value;
      document.getElementById("superOverModal").style.display = "none";
      launchSuperOver(getActiveMatch(), battingFirst);
    });
  }

  // Final Match Hub Controls
  const finalMatchCloseBtn = document.getElementById("finalMatchCloseBtn");
  if (finalMatchCloseBtn) {
    finalMatchCloseBtn.addEventListener("click", () => {
      document.getElementById("finalMatchModal").style.display = "none";
    });
  }

  const btnFinalViewScorecard = document.getElementById("btnFinalViewScorecard");
  if (btnFinalViewScorecard) {
    btnFinalViewScorecard.addEventListener("click", () => {
      document.getElementById("finalMatchModal").style.display = "none";
      const tabScorecard = document.getElementById("tabLiveScorecard");
      if (tabScorecard) tabScorecard.click();
    });
  }

  const btnFinalViewCommentary = document.getElementById("btnFinalViewCommentary");
  if (btnFinalViewCommentary) {
    btnFinalViewCommentary.addEventListener("click", () => {
      document.getElementById("finalMatchModal").style.display = "none";
      const tabCommentary = document.getElementById("tabLiveCommentary");
      if (tabCommentary) tabCommentary.click();
    });
  }

  const btnFinalShareMatch = document.getElementById("btnFinalShareMatch");
  if (btnFinalShareMatch) {
    btnFinalShareMatch.addEventListener("click", () => {
      const match = getActiveMatch();
      if (!match) return;
      const inn1 = match.innings1 ? `${match.innings1.battingTeam}: ${match.innings1.totalRuns}/${match.innings1.wickets} (${match.innings1.overs}.${match.innings1.balls} ov)` : "";
      const inn2 = match.innings2 ? `${match.innings2.battingTeam}: ${match.innings2.totalRuns}/${match.innings2.wickets} (${match.innings2.overs}.${match.innings2.balls} ov)` : "";
      const shareText = `🏏 CRIC YUVA MATCH RESULT 🏏\n${match.title} (${match.tournament})\n${match.teamA.name} vs ${match.teamB.name}\n\n📊 SCORES:\n${inn1}\n${inn2}\n\n🏆 RESULT: ${match.result}\n📍 Venue: ${match.ground}\n\nScored live on Cric Yuva App!`;

      if (navigator.share) {
        navigator.share({
          title: match.title,
          text: shareText
        }).catch(() => {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText).then(() => {
          showToast("Match summary copied to clipboard!");
        });
      } else {
        showToast("Match Result: " + match.result);
      }
    });
  }

  const btnFinalSaveHistory = document.getElementById("btnFinalSaveHistory");
  if (btnFinalSaveHistory) {
    btnFinalSaveHistory.addEventListener("click", () => {
      const match = getActiveMatch();
      if (!match) return;

      try {
        let history = [];
        const savedHist = localStorage.getItem("cricYuvaMatchHistory");
        if (savedHist) history = JSON.parse(savedHist);
        
        // Check if already in history
        const existingIdx = history.findIndex(m => m.matchId === match.matchId);
        if (existingIdx >= 0) {
          history[existingIdx] = match;
        } else {
          history.unshift(match);
        }

        localStorage.setItem("cricYuvaMatchHistory", JSON.stringify(history));
        showToast("Match successfully saved to History!");
      } catch (err) {
        console.error("Error saving match to history:", err);
        showToast("Saved to history!");
      }
    });
  }

  const btnFinalHome = document.getElementById("btnFinalHome");
  if (btnFinalHome) {
    btnFinalHome.addEventListener("click", () => {
      document.getElementById("finalMatchModal").style.display = "none";
      showScreen("screen5");
    });
  }

  // ==========================================
  // BALL DIRECTION MODAL & GROUND INTERACTION
  // ==========================================

  let selectedDirection = "Cover";

  function openBallDirectionModal(runs) {
    pendingBoundary = { runs: runs, direction: selectedDirection };
    const modal = document.getElementById("ballDirectionModal");
    const badge = document.getElementById("directionBoundaryBadge");
    const title = document.getElementById("directionModalTitle");
    const btnText = document.getElementById("btnConfirmDirectionText");

    if (badge) {
      badge.textContent = runs === 4 ? "FOUR 4" : "SIX 6";
      badge.className = `shot-boundary-pill ${runs === 6 ? 'six' : ''}`;
    }
    if (title) title.textContent = `Select Shot Direction (${runs === 4 ? 'FOUR' : 'SIX'})`;
    if (btnText) btnText.textContent = `CONFIRM ${runs === 4 ? 'FOUR' : 'SIX'} THROUGH ${selectedDirection.toUpperCase()}`;

    // Select default sector on field
    highlightDirectionOnGround(selectedDirection);

    if (modal) modal.style.display = "flex";
  }

  function highlightDirectionOnGround(direction) {
    selectedDirection = direction;
    const label = document.getElementById("selectedDirectionLabel");
    const btnText = document.getElementById("btnConfirmDirectionText");
    if (label) label.textContent = direction;
    if (btnText && pendingBoundary) {
      btnText.textContent = `CONFIRM ${pendingBoundary.runs === 4 ? 'FOUR' : 'SIX'} THROUGH ${direction.toUpperCase()}`;
    }

    // Highlight sector buttons on circular ground
    document.querySelectorAll(".ground-sector-zone").forEach(sec => {
      sec.classList.toggle("active", sec.dataset.direction === direction);
    });

    // Highlight chips
    document.querySelectorAll(".dir-chip").forEach(chip => {
      chip.classList.toggle("active", chip.dataset.direction === direction);
    });
  }

  // Bind Ground Sector Clicks
  document.querySelectorAll(".ground-sector-zone").forEach(sec => {
    sec.addEventListener("click", function () {
      highlightDirectionOnGround(this.dataset.direction);
    });
  });

  // Bind Quick Chips Clicks
  document.querySelectorAll(".dir-chip").forEach(chip => {
    chip.addEventListener("click", function () {
      highlightDirectionOnGround(this.dataset.direction);
    });
  });

  const btnConfirmDirection = document.getElementById("btnConfirmDirection");
  if (btnConfirmDirection) {
    btnConfirmDirection.addEventListener("click", function () {
      const modal = document.getElementById("ballDirectionModal");
      if (modal) modal.style.display = "none";

      if (pendingBoundary) {
        handleRunDelivery(pendingBoundary.runs, selectedDirection);
        pendingBoundary = null;
      }
    });
  }

  const directionModalCloseBtn = document.getElementById("directionModalCloseBtn");
  if (directionModalCloseBtn) {
    directionModalCloseBtn.addEventListener("click", function () {
      const modal = document.getElementById("ballDirectionModal");
      if (modal) modal.style.display = "none";
      if (pendingBoundary) {
        handleRunDelivery(pendingBoundary.runs, selectedDirection);
        pendingBoundary = null;
      }
    });
  }

  // ==========================================
  // SCORING BUTTONS BINDINGS (0-6, OUT, EXTRAS)
  // ==========================================

  // Runs 0, 1, 2, 3, 5
  [0, 1, 2, 3, 5].forEach(r => {
    const btn = document.getElementById(`btnScore${r}`);
    if (btn) {
      btn.addEventListener("click", function () {
        handleRunDelivery(r, "");
      });
    }
  });

  // Boundaries 4 & 6 -> Open Ball Direction Modal
  const btnScore4 = document.getElementById("btnScore4");
  if (btnScore4) {
    btnScore4.addEventListener("click", function () {
      openBallDirectionModal(4);
    });
  }

  const btnScore6 = document.getElementById("btnScore6");
  if (btnScore6) {
    btnScore6.addEventListener("click", function () {
      openBallDirectionModal(6);
    });
  }

  // OUT / WKT Button
  const btnScoreOut = document.getElementById("btnScoreOut");
  if (btnScoreOut) {
    btnScoreOut.addEventListener("click", function () {
      openWicketModal();
    });
  }

  // WIDE, NO BALL, BYE, LEG BYE, PENALTY Buttons
  const btnScoreWide = document.getElementById("btnScoreWide");
  if (btnScoreWide) btnScoreWide.addEventListener("click", () => openExtrasModal("WIDE"));

  const btnScoreNoBall = document.getElementById("btnScoreNoBall");
  if (btnScoreNoBall) btnScoreNoBall.addEventListener("click", () => openExtrasModal("NO BALL"));

  const btnScoreBye = document.getElementById("btnScoreBye");
  if (btnScoreBye) btnScoreBye.addEventListener("click", () => openExtrasModal("BYE"));

  const btnScoreLegBye = document.getElementById("btnScoreLegBye");
  if (btnScoreLegBye) btnScoreLegBye.addEventListener("click", () => openExtrasModal("LEG BYE"));

  const btnScorePenalty = document.getElementById("btnScorePenalty");
  if (btnScorePenalty) btnScorePenalty.addEventListener("click", () => openExtrasModal("PENALTY"));

  // ==========================================
  // WICKET MODAL & CONFIRMATION
  // ==========================================

  function openWicketModal() {
    const match = getActiveMatch();
    if (!match) return;
    const innings = getCurrentInnings(match);
    if (!innings) return;

    const modal = document.getElementById("wicketModal");
    const striker = innings.batting.find(b => b.isAtCrease && b.isStriker);
    const nonStriker = innings.batting.find(b => b.isAtCrease && !b.isStriker);

    const labelOutStriker = document.getElementById("labelOutStriker");
    const labelOutNonStriker = document.getElementById("labelOutNonStriker");
    if (labelOutStriker) labelOutStriker.textContent = striker ? `${striker.name} (Striker)` : "Striker";
    if (labelOutNonStriker) labelOutNonStriker.textContent = nonStriker ? `${nonStriker.name} (Non-Striker)` : "Non-Striker";

    // Populate Next Batter Dropdown
    const selectNext = document.getElementById("selectNextBatter");
    const groupNext = document.getElementById("groupNextBatter");
    if (selectNext) {
      selectNext.innerHTML = "";
      const unbatted = innings.batting.filter(b => !b.isAtCrease && !b.isOut);
      if (unbatted.length === 0) {
        if (groupNext) groupNext.style.display = "none";
      } else {
        if (groupNext) groupNext.style.display = "block";
        unbatted.forEach(b => {
          const opt = document.createElement("option");
          opt.value = b.name;
          opt.textContent = `${b.name} (${b.role})`;
          selectNext.appendChild(opt);
        });
      }
    }

    if (modal) modal.style.display = "flex";
  }

  const wicketForm = document.getElementById("wicketForm");
  if (wicketForm) {
    wicketForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const match = getActiveMatch();
      if (!match) return;
      const innings = getCurrentInnings(match);
      if (!innings) return;

      saveMatchHistorySnapshot(match);

      const wicketType = document.getElementById("selectWicketType").value;
      const outTarget = document.querySelector('input[name="outBatterRadio"]:checked')?.value || "striker";
      const fielderName = document.getElementById("inputFielderName").value.trim();
      const nextBatterName = document.getElementById("selectNextBatter")?.value;

      const striker = innings.batting.find(b => b.isAtCrease && b.isStriker);
      const nonStriker = innings.batting.find(b => b.isAtCrease && !b.isStriker);
      const dismissedBatter = outTarget === "striker" ? striker : nonStriker;
      const bowler = innings.bowling.find(b => b.isCurrentBowler) || innings.bowling[0];

      if (!dismissedBatter) return;

      // 1. Mark Dismissal
      dismissedBatter.isOut = true;
      dismissedBatter.isAtCrease = false;
      dismissedBatter.balls += 1;

      let dismissalStr = "";
      if (wicketType === "Bowled") dismissalStr = `b ${bowler.name}`;
      else if (wicketType === "Caught") dismissalStr = fielderName ? `c ${fielderName} b ${bowler.name}` : `c & b ${bowler.name}`;
      else if (wicketType === "LBW") dismissalStr = `lbw b ${bowler.name}`;
      else if (wicketType === "Run Out") dismissalStr = fielderName ? `run out (${fielderName})` : `run out`;
      else if (wicketType === "Stumped") dismissalStr = fielderName ? `st ${fielderName} b ${bowler.name}` : `st b ${bowler.name}`;
      else dismissalStr = wicketType;

      dismissedBatter.dismissal = dismissalStr;

      // 2. Update Wickets & Bowler Stats
      innings.wickets += 1;
      innings.balls += 1;
      bowler.balls += 1;
      if (["Bowled", "Caught", "LBW", "Stumped", "Hit Wicket"].includes(wicketType)) {
        bowler.wickets += 1;
      }

      // Record Fall of Wickets
      innings.fallOfWickets.push({
        wicketNum: innings.wickets,
        score: innings.totalRuns,
        over: `${innings.overs}.${innings.balls}`,
        batter: dismissedBatter.name
      });

      // 3. Bring Next Batter to Crease (if available)
      if (nextBatterName && innings.wickets < 10) {
        const nextBatter = innings.batting.find(b => b.name === nextBatterName);
        if (nextBatter) {
          nextBatter.isAtCrease = true;
          nextBatter.isStriker = (outTarget === "striker");
        }
      }

      // 4. Over Bubble & Commentary
      innings.currentOverDeliveries.push({
        label: "W",
        typeClass: "wicket",
        runs: 0,
        ballNumber: innings.balls
      });

      innings.commentary.push({
        over: `${innings.overs}.${innings.balls}`,
        event: "WICKET",
        badge: "W",
        text: `🔴 OUT! ${dismissedBatter.name} ${dismissalStr}. Score: ${innings.totalRuns}/${innings.wickets}`
      });

      // 5. Over Completion Check
      if (innings.balls >= 6) {
        completeOver(innings, bowler, match);
      }

      // 6. Check Innings Finished
      checkInningsCompletionStatus(match, innings);

      // Close modal & update UI
      document.getElementById("wicketModal").style.display = "none";
      saveActiveMatchState(match);
      renderLiveScoringPage(match);
    });
  }

  const wicketModalCloseBtn = document.getElementById("wicketModalCloseBtn");
  if (wicketModalCloseBtn) {
    wicketModalCloseBtn.addEventListener("click", () => {
      document.getElementById("wicketModal").style.display = "none";
    });
  }

  // ==========================================
  // EXTRAS MODAL & HANDLERS
  // ==========================================

  let currentExtraType = "WIDE";

  function openExtrasModal(type) {
    currentExtraType = type;
    const modal = document.getElementById("extrasModal");
    const title = document.getElementById("extrasModalTitle");
    const hint = document.getElementById("extrasRuleHint");
    const inputRuns = document.getElementById("inputCustomExtraRuns");
    const grid = document.getElementById("extrasOptionsGrid");

    if (title) title.textContent = `Record ${type}`;
    if (inputRuns) inputRuns.value = (type === "PENALTY" ? 5 : 1);

    if (hint) {
      if (type === "WIDE" || type === "NO BALL") {
        hint.textContent = `${type} does NOT count as a legal ball. 1 run added and an extra ball must be bowled.`;
      } else if (type === "BYE" || type === "LEG BYE") {
        hint.textContent = `${type} counts as a legal ball. Extra runs added to team total.`;
      } else {
        hint.textContent = `Penalty runs added directly to team total.`;
      }
    }

    if (grid) {
      grid.innerHTML = "";
      const runOptions = type === "PENALTY" ? [5, 10] : [1, 2, 3, 4, 5];
      runOptions.forEach(r => {
        const card = document.createElement("div");
        card.className = `extra-option-card ${r === (type === 'PENALTY' ? 5 : 1) ? 'active' : ''}`;
        card.innerHTML = `<span class="extra-opt-title">+${r}</span><span class="extra-opt-sub">Runs</span>`;
        card.addEventListener("click", () => {
          document.querySelectorAll(".extra-option-card").forEach(c => c.classList.remove("active"));
          card.classList.add("active");
          if (inputRuns) inputRuns.value = r;
        });
        grid.appendChild(card);
      });
    }

    if (modal) modal.style.display = "flex";
  }

  const btnConfirmExtras = document.getElementById("btnConfirmExtras");
  if (btnConfirmExtras) {
    btnConfirmExtras.addEventListener("click", function () {
      const match = getActiveMatch();
      if (!match) return;
      const innings = getCurrentInnings(match);
      if (!innings) return;

      saveMatchHistorySnapshot(match);

      const extraRuns = parseInt(document.getElementById("inputCustomExtraRuns").value) || 1;
      const bowler = innings.bowling.find(b => b.isCurrentBowler) || innings.bowling[0];
      const striker = innings.batting.find(b => b.isAtCrease && b.isStriker);

      if (!innings.extras) innings.extras = { wide: 0, noBall: 0, bye: 0, legBye: 0, penalty: 0, total: 0 };

      if (currentExtraType === "WIDE") {
        innings.totalRuns += extraRuns;
        bowler.runs += extraRuns;
        innings.extras.wide += extraRuns;
        innings.extras.total += extraRuns;

        innings.currentOverDeliveries.push({
          label: `${extraRuns > 1 ? extraRuns : ''}Wd`,
          typeClass: "extra",
          runs: extraRuns
        });

        innings.commentary.push({
          over: `${innings.overs}.${innings.balls}`,
          event: "WIDE",
          badge: "Wd",
          text: `Wide ball bowled by ${bowler.name}. +${extraRuns} extra run.`
        });
      } else if (currentExtraType === "NO BALL") {
        innings.totalRuns += extraRuns;
        bowler.runs += extraRuns;
        innings.extras.noBall += extraRuns;
        innings.extras.total += extraRuns;

        innings.currentOverDeliveries.push({
          label: `${extraRuns > 1 ? extraRuns : ''}Nb`,
          typeClass: "extra",
          runs: extraRuns
        });

        innings.commentary.push({
          over: `${innings.overs}.${innings.balls}`,
          event: "NO BALL",
          badge: "Nb",
          text: `No ball by ${bowler.name}! Free hit coming up. +${extraRuns} extra run.`
        });
      } else if (currentExtraType === "BYE" || currentExtraType === "LEG BYE") {
        innings.totalRuns += extraRuns;
        if (striker) striker.balls += 1;
        innings.balls += 1;
        bowler.balls += 1;

        if (currentExtraType === "BYE") innings.extras.bye += extraRuns;
        else innings.extras.legBye += extraRuns;
        innings.extras.total += extraRuns;

        innings.currentOverDeliveries.push({
          label: `${extraRuns}${currentExtraType === "BYE" ? 'B' : 'Lb'}`,
          typeClass: "extra",
          runs: extraRuns,
          ballNumber: innings.balls
        });

        innings.commentary.push({
          over: `${innings.overs}.${innings.balls}`,
          event: currentExtraType,
          badge: currentExtraType === "BYE" ? "B" : "Lb",
          text: `${currentExtraType} signaled by the umpire. +${extraRuns} run${extraRuns > 1 ? 's' : ''}.`
        });

        if (extraRuns % 2 !== 0) rotateStrike(innings);
        if (innings.balls >= 6) completeOver(innings, bowler, match);
      } else if (currentExtraType === "PENALTY") {
        innings.totalRuns += extraRuns;
        innings.extras.penalty += extraRuns;
        innings.extras.total += extraRuns;

        innings.commentary.push({
          over: `${innings.overs}.${innings.balls}`,
          event: "PENALTY",
          badge: "P",
          text: `Penalty runs awarded to batting side: +${extraRuns} runs.`
        });
      }

      checkInningsCompletionStatus(match, innings);

      document.getElementById("extrasModal").style.display = "none";
      saveActiveMatchState(match);
      renderLiveScoringPage(match);
    });
  }

  const extrasModalCloseBtn = document.getElementById("extrasModalCloseBtn");
  if (extrasModalCloseBtn) {
    extrasModalCloseBtn.addEventListener("click", () => {
      document.getElementById("extrasModal").style.display = "none";
    });
  }

  // ==========================================
  // CHANGE BOWLER MODAL & ASSIGNMENT
  // ==========================================

  function openChangeBowlerModal() {
    const match = getActiveMatch();
    if (!match) return;
    const innings = getCurrentInnings(match);
    if (!innings) return;

    const modal = document.getElementById("changeBowlerModal");
    const container = document.getElementById("bowlersListContainer");
    if (!container) return;

    container.innerHTML = "";
    const currentBowler = innings.bowling.find(b => b.isCurrentBowler);

    innings.bowling.forEach(b => {
      const isConsecutive = (b.lastOverBowled === innings.overs && innings.balls === 0);
      const card = document.createElement("div");
      card.className = `bowler-select-card ${b.isCurrentBowler ? 'active' : ''}`;
      if (isConsecutive) card.style.opacity = "0.5";

      card.innerHTML = `
        <div>
          <div class="bowler-card-name">${b.name} ${b.isCurrentBowler ? '<span style="color:var(--orange);font-size:10px;">(Current)</span>' : ''}</div>
          <div class="bowler-card-stats">${b.overs}.${b.balls} Ov • ${b.runs} R • ${b.wickets} W • Maidens: ${b.maidens || 0}</div>
        </div>
        <span class="bowler-card-role">${b.role}</span>
      `;

      card.addEventListener("click", function () {
        if (isConsecutive && innings.bowling.length > 1) {
          alert("According to cricket rules, the same bowler cannot bowl consecutive overs.");
          return;
        }

        innings.bowling.forEach(bow => bow.isCurrentBowler = false);
        b.isCurrentBowler = true;

        innings.commentary.push({
          over: `${innings.overs}.${innings.balls}`,
          event: "BOWLER CHANGE",
          badge: "BOW",
          text: `🔄 ${b.name} comes into the attack to bowl over ${innings.overs + 1}.`
        });

        if (modal) modal.style.display = "none";
        saveActiveMatchState(match);
        renderLiveScoringPage(match);
      });

      container.appendChild(card);
    });

    if (modal) modal.style.display = "flex";
  }

  const btnScorerChangeBowler = document.getElementById("btnScorerChangeBowler");
  if (btnScorerChangeBowler) btnScorerChangeBowler.addEventListener("click", openChangeBowlerModal);

  const btnChangeBowlerTop = document.getElementById("btnChangeBowlerTop");
  if (btnChangeBowlerTop) btnChangeBowlerTop.addEventListener("click", openChangeBowlerModal);

  const changeBowlerCloseBtn = document.getElementById("changeBowlerCloseBtn");
  if (changeBowlerCloseBtn) {
    changeBowlerCloseBtn.addEventListener("click", () => {
      document.getElementById("changeBowlerModal").style.display = "none";
    });
  }

  // ==========================================
  // SWAP STRIKE BUTTONS
  // ==========================================

  function handleSwapStrikeAction() {
    const match = getActiveMatch();
    if (!match) return;
    const innings = getCurrentInnings(match);
    if (!innings) return;

    saveMatchHistorySnapshot(match);
    rotateStrike(innings);

    saveActiveMatchState(match);
    renderLiveScoringPage(match);
  }

  const btnScorerSwapStrike = document.getElementById("btnScorerSwapStrike");
  if (btnScorerSwapStrike) btnScorerSwapStrike.addEventListener("click", handleSwapStrikeAction);

  const btnSwapStrikeTop = document.getElementById("btnSwapStrikeTop");
  if (btnSwapStrikeTop) btnSwapStrikeTop.addEventListener("click", handleSwapStrikeAction);

  // ==========================================
  // UNDO DELIVERY (MULTI-LEVEL REVERT)
  // ==========================================

  function handleUndoAction() {
    const match = getActiveMatch();
    if (!match || !match.historyStack || match.historyStack.length === 0) {
      alert("No previous scoring actions to undo.");
      return;
    }

    const previousSnapshot = match.historyStack.pop();
    match.currentInningIndex = previousSnapshot.currentInningIndex;
    match.status = previousSnapshot.status;
    match.innings1 = previousSnapshot.innings1;
    match.innings2 = previousSnapshot.innings2;

    saveActiveMatchState(match);
    renderLiveScoringPage(match);
  }

  const btnScorerUndo = document.getElementById("btnScorerUndo");
  if (btnScorerUndo) btnScorerUndo.addEventListener("click", handleUndoAction);

  const btnQuickUndo = document.getElementById("btnQuickUndo");
  if (btnQuickUndo) btnQuickUndo.addEventListener("click", handleUndoAction);

  // ==========================================
  // EDIT / CORRECT SCORE MODAL
  // ==========================================

  function openEditScoreModal() {
    const match = getActiveMatch();
    if (!match) return;
    const innings = getCurrentInnings(match);
    if (!innings) return;

    const modal = document.getElementById("editScoreModal");
    const runsInput = document.getElementById("editScoreRuns");
    const wktsInput = document.getElementById("editScoreWickets");
    const oversInput = document.getElementById("editScoreOvers");
    const ballsInput = document.getElementById("editScoreBalls");

    if (runsInput) runsInput.value = innings.totalRuns;
    if (wktsInput) wktsInput.value = innings.wickets;
    if (oversInput) oversInput.value = innings.overs;
    if (ballsInput) ballsInput.value = innings.balls;

    // Populate Striker, Non-Striker, Bowler dropdowns
    const selectStriker = document.getElementById("editSelectStriker");
    const selectNonStriker = document.getElementById("editSelectNonStriker");
    const selectBowler = document.getElementById("editSelectBowler");

    if (selectStriker && selectNonStriker) {
      selectStriker.innerHTML = "";
      selectNonStriker.innerHTML = "";
      (innings.batting || []).forEach(b => {
        const opt1 = document.createElement("option");
        opt1.value = b.name;
        opt1.textContent = `${b.name} (${b.role})`;
        if (b.isAtCrease && b.isStriker) opt1.selected = true;
        selectStriker.appendChild(opt1);

        const opt2 = document.createElement("option");
        opt2.value = b.name;
        opt2.textContent = `${b.name} (${b.role})`;
        if (b.isAtCrease && !b.isStriker) opt2.selected = true;
        selectNonStriker.appendChild(opt2);
      });
    }

    if (selectBowler) {
      selectBowler.innerHTML = "";
      (innings.bowling || []).forEach(b => {
        const opt = document.createElement("option");
        opt.value = b.name;
        opt.textContent = `${b.name} (${b.role})`;
        if (b.isCurrentBowler) opt.selected = true;
        selectBowler.appendChild(opt);
      });
    }

    if (modal) modal.style.display = "flex";
  }

  const editScoreForm = document.getElementById("editScoreForm");
  if (editScoreForm) {
    editScoreForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const match = getActiveMatch();
      if (!match) return;
      const innings = getCurrentInnings(match);
      if (!innings) return;

      saveMatchHistorySnapshot(match);

      innings.totalRuns = parseInt(document.getElementById("editScoreRuns").value) || 0;
      innings.wickets = parseInt(document.getElementById("editScoreWickets").value) || 0;
      innings.overs = parseInt(document.getElementById("editScoreOvers").value) || 0;
      innings.balls = parseInt(document.getElementById("editScoreBalls").value) || 0;

      const chosenStriker = document.getElementById("editSelectStriker").value;
      const chosenNonStriker = document.getElementById("editSelectNonStriker").value;
      const chosenBowler = document.getElementById("editSelectBowler").value;

      innings.batting.forEach(b => {
        b.isAtCrease = (b.name === chosenStriker || b.name === chosenNonStriker);
        b.isStriker = (b.name === chosenStriker);
      });

      innings.bowling.forEach(b => {
        b.isCurrentBowler = (b.name === chosenBowler);
      });

      innings.commentary.push({
        over: `${innings.overs}.${innings.balls}`,
        event: "SCORE CORRECTED",
        badge: "EDIT",
        text: `Score manually adjusted to ${innings.totalRuns}/${innings.wickets} (${innings.overs}.${innings.balls} Ov).`
      });

      document.getElementById("editScoreModal").style.display = "none";
      saveActiveMatchState(match);
      renderLiveScoringPage(match);
    });
  }

  const btnScorerEditScore = document.getElementById("btnScorerEditScore");
  if (btnScorerEditScore) btnScorerEditScore.addEventListener("click", openEditScoreModal);

  const btnQuickEditScore = document.getElementById("btnQuickEditScore");
  if (btnQuickEditScore) btnQuickEditScore.addEventListener("click", openEditScoreModal);

  const editScoreCloseBtn = document.getElementById("editScoreCloseBtn");
  if (editScoreCloseBtn) {
    editScoreCloseBtn.addEventListener("click", () => {
      document.getElementById("editScoreModal").style.display = "none";
    });
  }

  // ==========================================
  // MATCH STATUS CELEBRATION MODAL
  // ==========================================

  let matchStatusCallback = null;

  function showMatchStatusModal(heading, desc, btnText, callback) {
    const modal = document.getElementById("matchStatusModal");
    const h = document.getElementById("matchStatusHeading");
    const d = document.getElementById("matchStatusDesc");
    const btn = document.getElementById("btnActionMatchStatus");

    if (h) h.textContent = heading;
    if (d) d.textContent = desc;
    if (btn) btn.innerHTML = `<i class="fa-solid fa-play"></i> ${btnText}`;

    matchStatusCallback = callback;
    if (modal) modal.style.display = "flex";
  }

  const btnActionMatchStatus = document.getElementById("btnActionMatchStatus");
  if (btnActionMatchStatus) {
    btnActionMatchStatus.addEventListener("click", function () {
      document.getElementById("matchStatusModal").style.display = "none";
      if (typeof matchStatusCallback === "function") matchStatusCallback();
    });
  }

  const matchStatusCloseBtn = document.getElementById("matchStatusCloseBtn");
  if (matchStatusCloseBtn) {
    matchStatusCloseBtn.addEventListener("click", () => {
      document.getElementById("matchStatusModal").style.display = "none";
    });
  }

  // ==========================================
  // MATCH TABS SWITCHING (COMMENTARY, SCORECARD, SQUADS)
  // ==========================================

  const tabLiveCommentary = document.getElementById("tabLiveCommentary");
  const tabLiveScorecard = document.getElementById("tabLiveScorecard");
  const tabLiveSquads = document.getElementById("tabLiveSquads");

  const paneLiveCommentary = document.getElementById("paneLiveCommentary");
  const paneLiveScorecard = document.getElementById("paneLiveScorecard");
  const paneLiveSquads = document.getElementById("paneLiveSquads");

  function switchMatchTab(tab) {
    [tabLiveCommentary, tabLiveScorecard, tabLiveSquads].forEach(t => t?.classList.remove("active"));
    [paneLiveCommentary, paneLiveScorecard, paneLiveSquads].forEach(p => {
      if (p) p.style.display = "none";
    });

    if (tab === "commentary") {
      if (tabLiveCommentary) tabLiveCommentary.classList.add("active");
      if (paneLiveCommentary) paneLiveCommentary.style.display = "block";
    } else if (tab === "scorecard") {
      if (tabLiveScorecard) tabLiveScorecard.classList.add("active");
      if (paneLiveScorecard) paneLiveScorecard.style.display = "block";
      renderFullScorecardTab(getActiveMatch());
    } else if (tab === "squads") {
      if (tabLiveSquads) tabLiveSquads.classList.add("active");
      if (paneLiveSquads) paneLiveSquads.style.display = "block";
      renderSquadsTab(getActiveMatch());
    }
  }

  if (tabLiveCommentary) tabLiveCommentary.addEventListener("click", () => switchMatchTab("commentary"));
  if (tabLiveScorecard) tabLiveScorecard.addEventListener("click", () => switchMatchTab("scorecard"));
  if (tabLiveSquads) tabLiveSquads.addEventListener("click", () => switchMatchTab("squads"));

  // ==========================================
  // LIVE SCREEN NAVIGATION BUTTONS
  // ==========================================

  if (startMatchBackButton) {
    startMatchBackButton.addEventListener("click", function () {
      showScreen("screen5");
    });
  }

  if (liveScoreBackButton) {
    liveScoreBackButton.addEventListener("click", function () {
      showScreen("screen5");
    });
  }

  if (btnLiveBackHome) {
    btnLiveBackHome.addEventListener("click", function () {
      showScreen("screen5");
    });
  }

  if (btnLiveViewTeam) {
    btnLiveViewTeam.addEventListener("click", function () {
      renderMyTeamPage();
      showScreen("screen6");
    });
  }

  if (btnLiveEditSetup) {
    btnLiveEditSetup.addEventListener("click", function () {
      openStartMatchSetup();
    });
  }

  // AUTO-RESUME ACTIVE MATCH ON INITIAL APP LOAD (IF PERSISTED)
  const savedActiveMatch = getActiveMatch();
  if (savedActiveMatch && savedActiveMatch.status === "LIVE") {
    renderLiveScoringPage(savedActiveMatch);
  }

  // ==========================================
  // MATCH HISTORY SYSTEM (SCREEN 9 & STORAGE)
  // ==========================================

  const HISTORY_STORAGE_KEY = "cricYuvaMatchHistory";
  let activeHistoryFilter = "all"; // 'all', 'won', 'lost', 'tied'
  let activeHistorySort = "newest"; // 'newest', 'oldest'
  let pendingDeleteMatchId = null;
  let isDeleteAllAction = false;

  // Initialize sample history if none exists to ensure rich immediate experience
  function getMatchHistoryList() {
    try {
      const data = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error("Error reading match history:", e);
    }
    return [];
  }

  function saveMatchToHistoryStorage(match) {
    if (!match) return;
    try {
      const history = getMatchHistoryList();
      const existingIdx = history.findIndex(m => m.matchId === match.matchId);
      if (existingIdx >= 0) {
        history[existingIdx] = match;
      } else {
        history.unshift(match);
      }
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));

      // Synchronize match result with tournament system if linked
      if (typeof syncMatchToTournament === "function") {
        syncMatchToTournament(match);
      }
    } catch (e) {
      console.error("Error saving match to history storage:", e);
    }
  }

  // Check if sample history matches need to be seeded on first load
  function seedDefaultHistoryIfEmpty() {
    const list = getMatchHistoryList();
    if (list.length === 0) {
      const sampleMatches = [
        {
          matchId: "hist_sample_1",
          tournament: "Champions Trophy • Final",
          ground: "Yuva International Stadium",
          matchDate: new Date(Date.now() - 86400000 * 2).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
          overs: 20,
          status: "COMPLETED",
          result: "Royal Kings won by 18 runs",
          teamA: { name: "Royal Kings" },
          teamB: { name: "Super Stars" },
          toss: { winner: "Royal Kings", decision: "BAT" },
          currentInningIndex: 2,
          innings1: {
            battingTeam: "Royal Kings",
            bowlingTeam: "Super Stars",
            totalRuns: 204,
            wickets: 4,
            overs: 20,
            balls: 0,
            extras: { wide: 5, noBall: 1, bye: 2, legBye: 4, penalty: 0, total: 12 },
            batting: [
              { name: "Rohit Sharma", runs: 78, balls: 44, fours: 8, sixes: 4, isOut: true, dismissal: "c sub b Nortje" },
              { name: "Virat Kohli", runs: 65, balls: 38, fours: 6, sixes: 2, isOut: false, isAtCrease: false },
              { name: "Suryakumar Yadav", runs: 32, balls: 16, fours: 3, sixes: 2, isOut: true, dismissal: "b Ahmed" },
              { name: "Hardik Pandya", runs: 17, balls: 12, fours: 1, sixes: 1, isOut: false, isAtCrease: false }
            ],
            bowling: [
              { name: "A. Nortje", overs: 4, balls: 0, maidens: 0, runs: 38, wickets: 2 },
              { name: "K. Ahmed", overs: 4, balls: 0, maidens: 0, runs: 42, wickets: 1 },
              { name: "K. Yadav", overs: 4, balls: 0, maidens: 0, runs: 35, wickets: 1 }
            ],
            commentary: [
              { over: "19.6", event: "SIX", text: "Pandya lofts it high over deep mid-wicket for a massive MAXIMUM!", badge: "6", direction: "Mid-Wicket" },
              { over: "19.5", event: "FOUR", text: "Clean cover drive by Pandya racing to the boundary!", badge: "4", direction: "Cover" },
              { over: "18.3", event: "WICKET", text: "OUT! Caught at deep square leg! S. Yadav departs after a fine cameo.", badge: "W", direction: "Square Leg" }
            ],
            fallOfWickets: [
              { wicketNum: 1, score: 85, batter: "Rohit Sharma", over: "9.4" },
              { wicketNum: 2, score: 172, batter: "Suryakumar Yadav", over: "18.3" }
            ]
          },
          innings2: {
            battingTeam: "Super Stars",
            bowlingTeam: "Royal Kings",
            totalRuns: 186,
            wickets: 9,
            overs: 20,
            balls: 0,
            extras: { wide: 6, noBall: 0, bye: 1, legBye: 3, penalty: 0, total: 10 },
            batting: [
              { name: "David Warner", runs: 54, balls: 32, fours: 7, sixes: 2, isOut: true, dismissal: "c sub b Bumrah" },
              { name: "M. Marsh", runs: 42, balls: 26, fours: 4, sixes: 2, isOut: true, dismissal: "b Shami" },
              { name: "R. Pant", runs: 28, balls: 18, fours: 3, sixes: 1, isOut: true, dismissal: "c Keeper b Bumrah" }
            ],
            bowling: [
              { name: "J. Bumrah", overs: 4, balls: 0, maidens: 1, runs: 22, wickets: 4 },
              { name: "M. Shami", overs: 4, balls: 0, maidens: 0, runs: 34, wickets: 3 },
              { name: "R. Jadeja", overs: 4, balls: 0, maidens: 0, runs: 29, wickets: 1 }
            ],
            commentary: [
              { over: "19.6", event: "WICKET", text: "Bowled him! Clean timber by Bumrah to seal the championship title!", badge: "W", direction: "Straight" }
            ],
            fallOfWickets: [
              { wicketNum: 1, score: 62, batter: "David Warner", over: "6.5" },
              { wicketNum: 2, score: 110, batter: "M. Marsh", over: "12.1" }
            ]
          }
        },
        {
          matchId: "hist_sample_2",
          tournament: "Yuva Cup • Match 12",
          ground: "City Cricket Ground",
          matchDate: new Date(Date.now() - 86400000 * 5).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
          overs: 20,
          status: "COMPLETED",
          result: "Cric Yuva XI won by 7 wickets",
          teamA: { name: "Bengal Lions" },
          teamB: { name: "Cric Yuva XI" },
          toss: { winner: "Cric Yuva XI", decision: "BOWL" },
          currentInningIndex: 2,
          innings1: {
            battingTeam: "Bengal Lions",
            bowlingTeam: "Cric Yuva XI",
            totalRuns: 159,
            wickets: 7,
            overs: 20,
            balls: 0,
            extras: { wide: 4, noBall: 1, bye: 0, legBye: 2, penalty: 0, total: 7 },
            batting: [
              { name: "S. Roy", runs: 62, balls: 45, fours: 6, sixes: 2, isOut: true, dismissal: "b Bowler" },
              { name: "A. Bose", runs: 34, balls: 28, fours: 3, sixes: 0, isOut: false }
            ],
            bowling: [
              { name: "K. Yadav", overs: 4, balls: 0, maidens: 0, runs: 28, wickets: 3 }
            ],
            commentary: [
              { over: "19.6", event: "FOUR", text: "Boundary over backward point to finish the first innings.", badge: "4", direction: "Point" }
            ],
            fallOfWickets: [
              { wicketNum: 1, score: 45, batter: "S. Roy", over: "6.2" }
            ]
          },
          innings2: {
            battingTeam: "Cric Yuva XI",
            bowlingTeam: "Bengal Lions",
            totalRuns: 162,
            wickets: 3,
            overs: 17,
            balls: 1,
            extras: { wide: 5, noBall: 0, bye: 1, legBye: 2, penalty: 0, total: 8 },
            batting: [
              { name: "A. Sharma", runs: 71, balls: 42, fours: 7, sixes: 3, isOut: false },
              { name: "V. Verma", runs: 45, balls: 30, fours: 4, sixes: 2, isOut: true, dismissal: "c sub b Bose" }
            ],
            bowling: [
              { name: "A. Bose", overs: 3.1, balls: 0, maidens: 0, runs: 31, wickets: 2 }
            ],
            commentary: [
              { over: "17.1", event: "FOUR", text: "CRACKING SHOT! Driven through extra cover for FOUR to seal the victory!", badge: "4", direction: "Cover" }
            ],
            fallOfWickets: [
              { wicketNum: 1, score: 68, batter: "V. Verma", over: "8.4" }
            ]
          }
        }
      ];
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(sampleMatches));
    }
  }

  // Render the Match History Cards List
  function renderMatchHistoryScreen() {
    seedDefaultHistoryIfEmpty();
    const container = document.getElementById("historyCardsList");
    const emptyState = document.getElementById("historyEmptyState");
    const searchInput = document.getElementById("historySearchInput");
    const clearSearchBtn = document.getElementById("historyClearSearchBtn");

    if (!container) return;

    const allHistory = getMatchHistoryList();
    const query = (searchInput?.value || "").toLowerCase().trim();

    if (clearSearchBtn) {
      clearSearchBtn.style.display = query ? "block" : "none";
    }

    // Filter by counts for filter chips
    let countAll = allHistory.length;
    let countWon = 0;
    let countLost = 0;
    let countTied = 0;

    allHistory.forEach(m => {
      const res = (m.result || "").toLowerCase();
      if (res.includes("won")) {
        // Check if teamA won or teamB won
        countWon++;
      } else if (res.includes("lost")) {
        countLost++;
      } else if (res.includes("tie") || m.status === "TIED") {
        countTied++;
      } else {
        countWon++;
      }
    });

    const elCountAll = document.getElementById("historyCountAll");
    const elCountWon = document.getElementById("historyCountWon");
    const elCountLost = document.getElementById("historyCountLost");
    const elCountTied = document.getElementById("historyCountTied");

    if (elCountAll) elCountAll.textContent = countAll;
    if (elCountWon) elCountWon.textContent = countWon;
    if (elCountLost) elCountLost.textContent = countLost;
    if (elCountTied) elCountTied.textContent = countTied;

    // Apply Filter & Search
    let filtered = allHistory.filter(match => {
      // Search matching
      const t1 = (match.teamA?.name || "").toLowerCase();
      const t2 = (match.teamB?.name || "").toLowerCase();
      const tourney = (match.tournament || "").toLowerCase();
      const venue = (match.ground || "").toLowerCase();
      const res = (match.result || "").toLowerCase();

      const matchesQuery = !query || t1.includes(query) || t2.includes(query) || tourney.includes(query) || venue.includes(query) || res.includes(query);
      if (!matchesQuery) return false;

      // Filter matching
      if (activeHistoryFilter === "won") {
        return res.includes("won");
      } else if (activeHistoryFilter === "lost") {
        return res.includes("lost");
      } else if (activeHistoryFilter === "tied") {
        return res.includes("tie") || match.status === "TIED";
      }
      return true;
    });

    // Apply Sorting
    if (activeHistorySort === "oldest") {
      filtered.reverse();
    }

    // Render Cards
    container.innerHTML = "";

    if (filtered.length === 0) {
      if (emptyState) emptyState.style.display = "flex";
      container.style.display = "none";
      return;
    }

    if (emptyState) emptyState.style.display = "none";
    container.style.display = "flex";

    filtered.forEach((match, idx) => {
      const card = document.createElement("div");
      card.className = "history-match-card";
      card.dataset.matchId = match.matchId || `match_${idx}`;

      const tourneyName = match.tournament || "Cric Yuva Match";
      const dateText = match.matchDate || match.date || "Completed";
      const teamAName = match.teamA?.name || "Team A";
      const teamBName = match.teamB?.name || "Team B";

      const inn1 = match.innings1 || { totalRuns: 0, wickets: 0, overs: 0, balls: 0, battingTeam: teamAName };
      const inn2 = match.innings2 || { totalRuns: 0, wickets: 0, overs: 0, balls: 0, battingTeam: teamBName };

      const scoreA = inn1.battingTeam === teamAName 
        ? `${inn1.totalRuns}/${inn1.wickets} <small>(${inn1.overs}.${inn1.balls})</small>`
        : `${inn2.totalRuns}/${inn2.wickets} <small>(${inn2.overs}.${inn2.balls})</small>`;

      const scoreB = inn2.battingTeam === teamBName
        ? `${inn2.totalRuns}/${inn2.wickets} <small>(${inn2.overs}.${inn2.balls})</small>`
        : `${inn1.totalRuns}/${inn1.wickets} <small>(${inn1.overs}.${inn1.balls})</small>`;

      const resultText = match.result || "Match Concluded";
      const isWinnerA = resultText.toLowerCase().includes(teamAName.toLowerCase()) && resultText.toLowerCase().includes("won");
      const isWinnerB = resultText.toLowerCase().includes(teamBName.toLowerCase()) && resultText.toLowerCase().includes("won");

      const initialsA = teamAName.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase() || "TA";
      const initialsB = teamBName.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase() || "TB";

      card.innerHTML = `
        <div class="h-card-header">
          <span class="h-card-tourney"><i class="fa-solid fa-trophy"></i> ${tourneyName}</span>
          <span class="h-card-date">${dateText}</span>
        </div>

        <div class="h-card-body">
          <!-- TEAM A ROW -->
          <div class="h-team-row ${isWinnerA ? 'winner-row' : ''}">
            <div class="h-team-info">
              <div class="h-team-badge ${isWinnerA ? 'winner-badge' : ''}">${initialsA}</div>
              <span class="h-team-name-text">${teamAName} ${isWinnerA ? '👑' : ''}</span>
            </div>
            <div class="h-team-score-text">${scoreA}</div>
          </div>

          <!-- TEAM B ROW -->
          <div class="h-team-row ${isWinnerB ? 'winner-row' : ''}">
            <div class="h-team-info">
              <div class="h-team-badge ${isWinnerB ? 'winner-badge' : ''}">${initialsB}</div>
              <span class="h-team-name-text">${teamBName} ${isWinnerB ? '👑' : ''}</span>
            </div>
            <div class="h-team-score-text">${scoreB}</div>
          </div>
        </div>

        <div class="h-card-footer">
          <span class="h-card-result">${resultText}</span>
          <div class="h-card-actions">
            <button type="button" class="btn-card-mini-action btn-view-history-detail" data-id="${match.matchId}">
              <i class="fa-solid fa-eye"></i> Details
            </button>
            <button type="button" class="btn-card-delete btn-delete-single-history" data-id="${match.matchId}" title="Delete Match">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;

      // Tap card or Details button to open Match Details modal
      card.addEventListener("click", (e) => {
        if (e.target.closest(".btn-delete-single-history")) {
          e.stopPropagation();
          const mId = e.target.closest(".btn-delete-single-history").dataset.id;
          promptDeleteMatch(mId, false);
          return;
        }
        openHistoryMatchDetailsModal(match);
      });

      container.appendChild(card);
    });
  }

  // Open Full Match Details Modal
  function openHistoryMatchDetailsModal(match) {
    if (!match) return;

    const modal = document.getElementById("historyDetailsModal");
    const tourneyBadge = document.getElementById("historyModalTourney");
    const dateTop = document.getElementById("historyModalDate");
    const resultText = document.getElementById("historyModalResult");
    const venueOvers = document.getElementById("historyModalVenueOvers");

    const teamAName = document.getElementById("historyTeamAName");
    const teamARuns = document.getElementById("historyTeamARuns");
    const teamBName = document.getElementById("historyTeamBName");
    const teamBRuns = document.getElementById("historyTeamBRuns");

    const teamACard = document.getElementById("historyTeamACard");
    const teamBCard = document.getElementById("historyTeamBCard");

    if (tourneyBadge) tourneyBadge.textContent = match.tournament || "Cric Yuva Match";
    if (dateTop) dateTop.textContent = match.matchDate || match.date || "Completed Match";
    if (resultText) resultText.textContent = match.result || "Match Finished";
    if (venueOvers) venueOvers.textContent = `${match.ground || "Ground"} • ${match.overs || 20} Overs Match`;

    const inn1 = match.innings1 || { battingTeam: match.teamA?.name || "Team A", totalRuns: 0, wickets: 0, overs: 0, balls: 0 };
    const inn2 = match.innings2 || { battingTeam: match.teamB?.name || "Team B", totalRuns: 0, wickets: 0, overs: 0, balls: 0 };

    if (teamAName) teamAName.textContent = inn1.battingTeam;
    if (teamARuns) teamARuns.innerHTML = `${inn1.totalRuns}/${inn1.wickets} <small>(${inn1.overs}.${inn1.balls} Ov)</small>`;
    if (teamBName) teamBName.textContent = inn2.battingTeam;
    if (teamBRuns) teamBRuns.innerHTML = `${inn2.totalRuns}/${inn2.wickets} <small>(${inn2.overs}.${inn2.balls} Ov)</small>`;

    const resLower = (match.result || "").toLowerCase();
    if (teamACard) teamACard.classList.toggle("winner-card", resLower.includes(inn1.battingTeam.toLowerCase()) && resLower.includes("won"));
    if (teamBCard) teamBCard.classList.toggle("winner-card", resLower.includes(inn2.battingTeam.toLowerCase()) && resLower.includes("won"));

    // Populate Info tab
    const tossEl = document.getElementById("hModalTossText");
    const venueEl = document.getElementById("hModalVenueText");
    const dateEl = document.getElementById("hModalDateTimeText");

    if (tossEl) tossEl.textContent = match.toss ? `${match.toss.winner} won toss (${match.toss.decision})` : "Toss recorded";
    if (venueEl) venueEl.textContent = match.ground || "Yuva Cricket Arena";
    if (dateEl) dateEl.textContent = match.matchDate || match.date || "Completed";

    // Populate Awards
    const awardsContainer = document.getElementById("hModalAwardsContainer");
    if (awardsContainer) {
      const awards = calculateMatchAwards(match);
      if (awards) {
        awardsContainer.innerHTML = `
          <div class="award-card potm-card">
            <div class="award-badge-pill"><i class="fa-solid fa-crown"></i> PLAYER OF THE MATCH</div>
            <div class="award-player-name">${awards.potm.name}</div>
            <div class="award-team-name">${awards.potm.team}</div>
            <div class="award-stat-highlight">${awards.potm.runs > 0 ? `${awards.potm.runs} Runs` : ''} ${awards.potm.wickets > 0 ? `${awards.potm.wickets} Wickets` : ''}</div>
          </div>
          <div class="awards-secondary-grid">
            <div class="award-card mini-award">
              <div class="mini-award-label"><i class="fa-solid fa-baseball-bat-ball"></i> Best Batter</div>
              <div class="mini-award-name">${awards.bestBatter.name}</div>
              <div class="mini-award-stat">${awards.bestBatter.runs} runs (${awards.bestBatter.balls}b, ${awards.bestBatter.fours}x4, ${awards.bestBatter.sixes}x6)</div>
            </div>
            <div class="award-card mini-award">
              <div class="mini-award-label"><i class="fa-solid fa-bullseye"></i> Best Bowler</div>
              <div class="mini-award-name">${awards.bestBowler.name}</div>
              <div class="mini-award-stat">${awards.bestBowler.wickets} wkts for ${awards.bestBowler.runsConceded} runs</div>
            </div>
          </div>
        `;
      } else {
        awardsContainer.innerHTML = `<div style="color:#64748b;font-size:12px;text-align:center;padding:10px;">Awards data calculated upon match completion.</div>`;
      }
    }

    // Populate Scorecard in History Modal
    const scorecardContainer = document.getElementById("historyModalScorecardContainer");
    if (scorecardContainer) {
      scorecardContainer.innerHTML = "";
      
      function buildHistoryInnTable(innings, innNum) {
        if (!innings) return "";
        const ext = innings.extras || { wide: 0, noBall: 0, bye: 0, legBye: 0, penalty: 0, total: 0 };
        const totalBalls = (innings.overs * 6) + innings.balls;
        const crr = totalBalls > 0 ? ((innings.totalRuns / totalBalls) * 6).toFixed(2) : "0.00";

        let innHtml = `
          <div class="scorecard-innings-box" style="margin-bottom:14px;">
            <div class="scorecard-innings-title-row">
              <div class="scorecard-team-heading">
                <span style="background:var(--orange);color:#fff;font-size:10px;padding:2px 6px;border-radius:4px;font-weight:900;">${innNum === 1 ? '1st INNING' : '2nd INNING'}</span>
                <span>${innings.battingTeam}</span>
              </div>
              <div class="scorecard-team-total">
                ${innings.totalRuns}/${innings.wickets} <span style="font-size:11px;color:#94a3b8;">(${innings.overs}.${innings.balls} Ov, CRR: ${crr})</span>
              </div>
            </div>

            <!-- BATTING -->
            <div class="scorecard-section-label"><i class="fa-solid fa-baseball-bat-ball"></i> Batting</div>
            <div class="scorecard-table-wrapper">
              <table class="scorecard-full-table">
                <thead>
                  <tr>
                    <th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th>
                  </tr>
                </thead>
                <tbody>
        `;

        (innings.batting || []).forEach(b => {
          const sr = b.balls > 0 ? ((b.runs / b.balls) * 100).toFixed(1) : "0.0";
          innHtml += `
            <tr style="cursor:pointer;" onclick="openPlayerStatsModal('${b.name.replace(/'/g, "\\'")}')" title="View ${b.name} Career Stats">
              <td>
                <div class="batter-title">${b.name} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:9px;color:#f97316;opacity:0.8;margin-left:3px;"></i></div>
                <div class="batter-dismissal ${b.isOut ? 'out' : 'not-out'}">${b.isOut ? (b.dismissal || 'Out') : 'not out *'}</div>
              </td>
              <td><strong style="color:${b.runs >= 50 ? '#fbbf24' : '#fff'};">${b.runs}</strong></td>
              <td>${b.balls}</td>
              <td>${b.fours || 0}</td>
              <td>${b.sixes || 0}</td>
              <td>${sr}</td>
            </tr>
          `;
        });

        innHtml += `
                </tbody>
              </table>
            </div>

            <div class="scorecard-extras-row">
              <div><span class="scorecard-extras-label">Extras: </span><span class="scorecard-extras-breakdown">(b ${ext.bye || 0}, lb ${ext.legBye || 0}, w ${ext.wide || 0}, nb ${ext.noBall || 0})</span></div>
              <div class="scorecard-extras-val">${ext.total || 0}</div>
            </div>

            <!-- BOWLING -->
            <div class="scorecard-section-label" style="color:#38bdf8;margin-top:10px;"><i class="fa-solid fa-bullseye"></i> Bowling (${innings.bowlingTeam})</div>
            <div class="scorecard-table-wrapper">
              <table class="scorecard-full-table">
                <thead>
                  <tr>
                    <th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>ECON</th>
                  </tr>
                </thead>
                <tbody>
        `;

        (innings.bowling || []).forEach(b => {
          const bBalls = (b.overs * 6) + b.balls;
          const econ = bBalls > 0 ? ((b.runs / bBalls) * 6).toFixed(2) : "0.00";
          innHtml += `
            <tr style="cursor:pointer;" onclick="openPlayerStatsModal('${b.name.replace(/'/g, "\\'")}')" title="View ${b.name} Career Stats">
              <td><div class="batter-title">${b.name} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:9px;color:#38bdf8;opacity:0.8;margin-left:3px;"></i></div></td>
              <td>${b.overs}.${b.balls}</td>
              <td>${b.maidens || 0}</td>
              <td>${b.runs || 0}</td>
              <td><strong style="color:#38bdf8;">${b.wickets || 0}</strong></td>
              <td>${econ}</td>
            </tr>
          `;
        });

        innHtml += `
                </tbody>
              </table>
            </div>
          </div>
        `;

        return innHtml;
      }

      let scHtml = buildHistoryInnTable(inn1, 1);
      if (inn2) scHtml += buildHistoryInnTable(inn2, 2);
      scorecardContainer.innerHTML = scHtml;
    }

    // Populate Commentary in History Modal
    const commList = document.getElementById("historyModalCommentaryList");
    if (commList) {
      commList.innerHTML = "";
      const comm1 = inn1.commentary || [];
      const comm2 = inn2?.commentary || [];
      const allComms = [...comm2, ...comm1];

      if (allComms.length === 0) {
        commList.innerHTML = `<div style="text-align:center;padding:20px;color:#64748b;font-size:12px;">No commentary logged for this match.</div>`;
      } else {
        allComms.forEach(c => {
          const item = document.createElement("div");
          item.className = "commentary-item-card";
          let pillClass = "four";
          if (c.event === "SIX") pillClass = "six";
          else if (c.event === "WICKET") pillClass = "wicket";
          else if (["WIDE", "NO BALL", "BYE", "LEG BYE"].includes(c.event)) pillClass = "extra";

          const dirHtml = c.direction ? `<span class="comm-direction-badge"><i class="fa-solid fa-compass"></i> ${c.direction}</span>` : "";

          item.innerHTML = `
            <div class="commentary-meta-row">
              <span class="comm-over-tag">Over ${c.over}</span>
              <span class="comm-event-pill ${pillClass}">${c.badge || c.event}</span>
            </div>
            <div class="comm-desc-text">
              ${dirHtml}
              <span>${c.text}</span>
            </div>
          `;
          commList.appendChild(item);
        });
      }
    }

    // Setup Detail modal buttons
    const btnDelThis = document.getElementById("btnHistoryDeleteThisMatch");
    if (btnDelThis) {
      btnDelThis.onclick = () => {
        promptDeleteMatch(match.matchId, false);
      };
    }

    const btnShare = document.getElementById("btnHistoryShareMatch");
    if (btnShare) {
      btnShare.onclick = () => {
        const shareText = `🏏 Cric Yuva Match Result:\n${match.teamA?.name} vs ${match.teamB?.name}\n🏆 ${match.result}\nScore: ${inn1.battingTeam} ${inn1.totalRuns}/${inn1.wickets} vs ${inn2.battingTeam} ${inn2.totalRuns}/${inn2.wickets}`;
        if (navigator.share) {
          navigator.share({ title: "Cric Yuva Match Result", text: shareText }).catch(() => {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(shareText).then(() => {
            showToast("Match details copied to clipboard!");
          });
        } else {
          showToast(match.result);
        }
      };
    }

    // Default to summary tab
    switchHistoryDetailsTab("summary");
    if (modal) modal.style.display = "flex";
  }

  // Switch tabs in Details Modal
  function switchHistoryDetailsTab(tab) {
    const tabs = document.querySelectorAll(".h-nav-tab");
    tabs.forEach(t => {
      t.classList.toggle("active", t.dataset.htab === tab);
    });

    const pSummary = document.getElementById("hPaneSummary");
    const pScorecard = document.getElementById("hPaneScorecard");
    const pCommentary = document.getElementById("hPaneCommentary");

    if (pSummary) pSummary.style.display = tab === "summary" ? "block" : "none";
    if (pScorecard) pScorecard.style.display = tab === "scorecard" ? "block" : "none";
    if (pCommentary) pCommentary.style.display = tab === "commentary" ? "block" : "none";
  }

  // Delete Prompt
  function promptDeleteMatch(matchId, isAll) {
    pendingDeleteMatchId = matchId;
    isDeleteAllAction = isAll;

    const modal = document.getElementById("deleteConfirmModal");
    const title = document.getElementById("deleteConfirmTitle");
    const msg = document.getElementById("deleteConfirmMessage");

    if (isAll) {
      if (title) title.textContent = "Clear All Match History?";
      if (msg) msg.textContent = "This will permanently remove all saved match records from history. Active/Live match data will NOT be affected.";
    } else {
      if (title) title.textContent = "Delete This Match?";
      if (msg) msg.textContent = "Are you sure you want to remove this match from your history? This action cannot be undone.";
    }

    if (modal) modal.style.display = "flex";
  }

  // Perform Deletion
  function executeHistoryDeletion() {
    try {
      if (isDeleteAllAction) {
        localStorage.removeItem(HISTORY_STORAGE_KEY);
        showToast("All match history cleared.");
      } else if (pendingDeleteMatchId) {
        let history = getMatchHistoryList();
        history = history.filter(m => m.matchId !== pendingDeleteMatchId);
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
        showToast("Match removed from history.");
      }
    } catch (e) {
      console.error("Deletion error:", e);
    }

    // Close modals
    const delModal = document.getElementById("deleteConfirmModal");
    const detModal = document.getElementById("historyDetailsModal");
    if (delModal) delModal.style.display = "none";
    if (detModal) detModal.style.display = "none";

    renderMatchHistoryScreen();
  }

  // Event Listeners for Match History Screen & Modals
  const historyBackButton = document.getElementById("historyBackButton");
  if (historyBackButton) {
    historyBackButton.addEventListener("click", () => showScreen("screen5"));
  }

  const historyDetailsCloseBtn = document.getElementById("historyDetailsCloseBtn");
  if (historyDetailsCloseBtn) {
    historyDetailsCloseBtn.addEventListener("click", () => {
      document.getElementById("historyDetailsModal").style.display = "none";
    });
  }

  const deleteConfirmCloseBtn = document.getElementById("deleteConfirmCloseBtn");
  const btnCancelDeleteAction = document.getElementById("btnCancelDeleteAction");
  if (deleteConfirmCloseBtn) {
    deleteConfirmCloseBtn.addEventListener("click", () => {
      document.getElementById("deleteConfirmModal").style.display = "none";
    });
  }
  if (btnCancelDeleteAction) {
    btnCancelDeleteAction.addEventListener("click", () => {
      document.getElementById("deleteConfirmModal").style.display = "none";
    });
  }

  const btnConfirmDeleteAction = document.getElementById("btnConfirmDeleteAction");
  if (btnConfirmDeleteAction) {
    btnConfirmDeleteAction.addEventListener("click", executeHistoryDeletion);
  }

  const btnClearAllHistoryBtn = document.getElementById("btnClearAllHistoryBtn");
  if (btnClearAllHistoryBtn) {
    btnClearAllHistoryBtn.addEventListener("click", () => {
      promptDeleteMatch(null, true);
    });
  }

  // Search field listener
  const historySearchInput = document.getElementById("historySearchInput");
  if (historySearchInput) {
    historySearchInput.addEventListener("input", renderMatchHistoryScreen);
  }

  const historyClearSearchBtn = document.getElementById("historyClearSearchBtn");
  if (historyClearSearchBtn) {
    historyClearSearchBtn.addEventListener("click", () => {
      if (historySearchInput) historySearchInput.value = "";
      renderMatchHistoryScreen();
    });
  }

  // Filter chips
  const filterChips = document.querySelectorAll(".history-filter-chip");
  filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      filterChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeHistoryFilter = chip.dataset.filter || "all";
      renderMatchHistoryScreen();
    });
  });

  // Sort select
  const historySortSelect = document.getElementById("historySortSelect");
  if (historySortSelect) {
    historySortSelect.addEventListener("change", (e) => {
      activeHistorySort = e.target.value;
      renderMatchHistoryScreen();
    });
  }

  // History details tab switches
  const hTabs = document.querySelectorAll(".h-nav-tab");
  hTabs.forEach(t => {
    t.addEventListener("click", () => {
      switchHistoryDetailsTab(t.dataset.htab);
    });
  });

  // Empty state buttons
  const btnEmptyStateStartMatch = document.getElementById("btnEmptyStateStartMatch");
  if (btnEmptyStateStartMatch) {
    btnEmptyStateStartMatch.addEventListener("click", () => {
      openStartMatchSetup();
    });
  }

  const btnEmptyStateGoHome = document.getElementById("btnEmptyStateGoHome");
  if (btnEmptyStateGoHome) {
    btnEmptyStateGoHome.addEventListener("click", () => {
      showScreen("screen5");
    });
  }

  // Navigations to Match History from Bottom Nav & Home Page Cards
  const navHomeFromHistory = document.getElementById("navHomeFromHistory");
  if (navHomeFromHistory) {
    navHomeFromHistory.addEventListener("click", () => showScreen("screen5"));
  }

  const navMatchesFromHistory = document.getElementById("navMatchesFromHistory");
  if (navMatchesFromHistory) {
    navMatchesFromHistory.addEventListener("click", () => {
      renderMatchHistoryScreen();
    });
  }

  const centerPlusBtnHistory = document.getElementById("centerPlusBtnHistory");
  if (centerPlusBtnHistory) {
    centerPlusBtnHistory.addEventListener("click", () => {
      openStartMatchSetup();
    });
  }

  // Connect Past Matches Tab in Screen 5 to History Modal
  const pastMatchesCards = document.querySelectorAll("#pastMatchesContainer .view-scorecard-btn");
  if (pastMatchesCards && pastMatchesCards.length > 0) {
    pastMatchesCards.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const history = getMatchHistoryList();
        if (history[idx]) {
          openHistoryMatchDetailsModal(history[idx]);
        } else if (history.length > 0) {
          openHistoryMatchDetailsModal(history[0]);
        } else {
          renderMatchHistoryScreen();
          showScreen("screen9");
        }
      });
    });
  }

  // ==========================================
  // PLAYER STATISTICS & LEADERBOARDS MODULE (SCREEN 10)
  // ==========================================

  let activeStatsScope = "all"; // 'all', 'recent'
  let activeStatsTournament = "all"; // 'all' or specific tournament
  let activeStatsCategory = "rankings"; // 'rankings', 'batting', 'bowling', 'fielding', 'directory'
  let activeStatsSort = "default";
  let statsSearchQuery = "";
  let activePlayerDetailTab = "overview";
  let currentViewingPlayer = null;

  // Helper to extract initials
  function getPlayerInitials(name) {
    if (!name) return "P";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Calculate comprehensive player statistics across match history & squad
  function calculateAllPlayerStats(scope = activeStatsScope, tourneyFilter = activeStatsTournament) {
    const rawMatches = getMatchHistoryList();
    let matches = [...rawMatches];

    // Filter by Tournament if requested
    if (tourneyFilter && tourneyFilter !== "all") {
      matches = matches.filter(m => (m.tournament || "").toLowerCase().trim() === tourneyFilter.toLowerCase().trim());
    }

    // Filter by Scope (Recent = last 5 matches)
    if (scope === "recent") {
      matches = matches.slice(0, 5);
    }

    const playerMap = new Map();

    // Helper to get or create player entry
    function getOrCreatePlayer(name, teamName = "Yuva XI") {
      if (!name || typeof name !== "string") return null;
      const cleanName = name.trim();
      if (!cleanName) return null;

      const normKey = cleanName.toLowerCase();
      if (!playerMap.has(normKey)) {
        playerMap.set(normKey, {
          name: cleanName,
          team: teamName || "Team",
          role: "Batter",
          jersey: "#" + (Math.floor(Math.random() * 88) + 10),
          battingStyle: "Right-hand Bat",
          bowlingStyle: "Right-arm Medium",
          photo: "",

          // Batting Metrics
          matchIds: new Set(),
          innings: 0,
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          highestScore: 0,
          isHighestScoreNotOut: false,
          dismissals: 0,
          notOuts: 0,
          ducks: 0,
          fifties: 0,
          hundreds: 0,

          // Bowling Metrics
          matchesBowledIds: new Set(),
          ballsBowled: 0,
          maidens: 0,
          runsConceded: 0,
          wickets: 0,
          bestBowlingWkts: 0,
          bestBowlingRuns: 999,
          threeWkts: 0,
          fiveWkts: 0,

          // Fielding Metrics
          catches: 0,
          runOuts: 0,
          stumpings: 0,

          // Awards & Match Logs
          potmCount: 0,
          bestBatterCount: 0,
          bestBowlerCount: 0,
          matchLogs: []
        });
      }

      const p = playerMap.get(normKey);
      if (teamName && (p.team === "Yuva XI" || p.team === "Team")) {
        p.team = teamName;
      }
      return p;
    }

    // Seed squad players from My Team so all roster members appear in directory
    try {
      const myTeam = getMyTeamData();
      if (myTeam && myTeam.players) {
        myTeam.players.forEach(sp => {
          const entry = getOrCreatePlayer(sp.name, myTeam.teamName || "Mumbai Yuva XI");
          if (entry) {
            entry.role = sp.role || entry.role;
            entry.jersey = sp.jersey ? `#${sp.jersey}` : entry.jersey;
            entry.battingStyle = sp.battingStyle || entry.battingStyle;
            entry.bowlingStyle = sp.bowlingStyle || entry.bowlingStyle;
            if (sp.photo) entry.photo = sp.photo;
          }
        });
      }
    } catch (e) {
      console.warn("Could not read squad players:", e);
    }

    // Process every completed match in the filtered list
    matches.forEach(match => {
      const mId = match.matchId || `m_${Math.random()}`;
      const tA = match.teamA?.name || "Team A";
      const tB = match.teamB?.name || "Team B";
      const tourneyName = match.tournament || "Cric Yuva Trophy";
      const matchDate = match.matchDate || match.date || "Recent Match";
      const ground = match.ground || "Yuva Stadium";
      const resultText = match.result || "Match Concluded";

      const awards = calculateMatchAwards(match);

      // Track individual player performance in this specific match
      const currentMatchPerfs = new Map();

      function getMatchPerf(playerName, playerTeam) {
        const pObj = getOrCreatePlayer(playerName, playerTeam);
        if (!pObj) return null;
        const normKey = playerName.toLowerCase().trim();
        if (!currentMatchPerfs.has(normKey)) {
          currentMatchPerfs.set(normKey, {
            player: pObj,
            batting: null,
            bowling: null,
            catches: 0,
            runOuts: 0,
            stumpings: 0
          });
        }
        return currentMatchPerfs.get(normKey);
      }

      // Process Innings 1 and Innings 2
      const inningsList = [
        { inn: match.innings1, batTeam: match.innings1?.battingTeam || tA, bowlTeam: match.innings1?.bowlingTeam || tB },
        { inn: match.innings2, batTeam: match.innings2?.battingTeam || tB, bowlTeam: match.innings2?.bowlingTeam || tA }
      ];

      inningsList.forEach(({ inn, batTeam, bowlTeam }) => {
        if (!inn) return;

        // Process Batters
        (inn.batting || []).forEach(b => {
          if (!b.name) return;
          const p = getOrCreatePlayer(b.name, batTeam);
          if (!p) return;

          p.matchIds.add(mId);
          p.innings += 1;

          const bRuns = Number(b.runs) || 0;
          const bBalls = Number(b.balls) || 0;
          const bFours = Number(b.fours) || 0;
          const bSixes = Number(b.sixes) || 0;

          p.runs += bRuns;
          p.balls += bBalls;
          p.fours += bFours;
          p.sixes += bSixes;

          if (b.isOut) {
            p.dismissals += 1;
            if (bRuns === 0) p.ducks += 1;
          } else {
            p.notOuts += 1;
          }

          if (bRuns >= 100) p.hundreds += 1;
          else if (bRuns >= 50) p.fifties += 1;

          if (bRuns > p.highestScore || (bRuns === p.highestScore && !b.isOut)) {
            p.highestScore = bRuns;
            p.isHighestScoreNotOut = !b.isOut;
          }

          const mPerf = getMatchPerf(b.name, batTeam);
          if (mPerf) {
            mPerf.batting = {
              runs: bRuns,
              balls: bBalls,
              fours: bFours,
              sixes: bSixes,
              isOut: !!b.isOut,
              dismissal: b.dismissal || (b.isOut ? "Out" : "not out *"),
              sr: bBalls > 0 ? ((bRuns / bBalls) * 100).toFixed(1) : "0.0"
            };
          }

          // Parse dismissal text for fielding credits
          if (b.isOut && b.dismissal) {
            const dis = b.dismissal.toLowerCase();
            if (dis.includes("c & b ") || dis.includes("c&b ")) {
              const bowlerName = b.dismissal.replace(/c\s*&\s*b\s*/i, "").trim();
              if (bowlerName) {
                const fP = getOrCreatePlayer(bowlerName, bowlTeam);
                if (fP) {
                  fP.catches += 1;
                  fP.matchIds.add(mId);
                  const fPerf = getMatchPerf(bowlerName, bowlTeam);
                  if (fPerf) fPerf.catches += 1;
                }
              }
            } else if (dis.startsWith("c ") && dis.includes(" b ")) {
              const parts = b.dismissal.split(/\s+b\s+/i);
              const catcherName = parts[0].replace(/^c\s+/i, "").replace(/^sub\s*\(/i, "").replace(/\)$/, "").trim();
              if (catcherName && !catcherName.toLowerCase().includes("sub")) {
                const fP = getOrCreatePlayer(catcherName, bowlTeam);
                if (fP) {
                  fP.catches += 1;
                  fP.matchIds.add(mId);
                  const fPerf = getMatchPerf(catcherName, bowlTeam);
                  if (fPerf) fPerf.catches += 1;
                }
              }
            } else if (dis.startsWith("st ") && dis.includes(" b ")) {
              const parts = b.dismissal.split(/\s+b\s+/i);
              const keeperName = parts[0].replace(/^st\s+/i, "").trim();
              if (keeperName) {
                const fP = getOrCreatePlayer(keeperName, bowlTeam);
                if (fP) {
                  fP.stumpings += 1;
                  fP.matchIds.add(mId);
                  const fPerf = getMatchPerf(keeperName, bowlTeam);
                  if (fPerf) fPerf.stumpings += 1;
                }
              }
            } else if (dis.includes("run out")) {
              const matchFielder = b.dismissal.match(/\(([^)]+)\)/);
              if (matchFielder && matchFielder[1]) {
                const fielderNames = matchFielder[1].split("/");
                fielderNames.forEach(fn => {
                  const cleanFn = fn.trim();
                  if (cleanFn) {
                    const fP = getOrCreatePlayer(cleanFn, bowlTeam);
                    if (fP) {
                      fP.runOuts += 1;
                      fP.matchIds.add(mId);
                      const fPerf = getMatchPerf(cleanFn, bowlTeam);
                      if (fPerf) fPerf.runOuts += 1;
                    }
                  }
                });
              }
            }
          }
        });

        // Process Bowlers
        (inn.bowling || []).forEach(bw => {
          if (!bw.name) return;
          const p = getOrCreatePlayer(bw.name, bowlTeam);
          if (!p) return;

          p.matchIds.add(mId);
          p.matchesBowledIds.add(mId);

          const bwOvers = Number(bw.overs) || 0;
          const bwBalls = Number(bw.balls) || 0;
          const totalBalls = (bwOvers * 6) + bwBalls;
          const bwRuns = Number(bw.runs) || 0;
          const bwWkts = Number(bw.wickets) || 0;
          const bwMaidens = Number(bw.maidens) || 0;

          p.ballsBowled += totalBalls;
          p.maidens += bwMaidens;
          p.runsConceded += bwRuns;
          p.wickets += bwWkts;

          if (bwWkts >= 5) p.fiveWkts += 1;
          else if (bwWkts >= 3) p.threeWkts += 1;

          // Check best bowling figures
          if (bwWkts > p.bestBowlingWkts || (bwWkts === p.bestBowlingWkts && bwRuns < p.bestBowlingRuns && bwWkts > 0)) {
            p.bestBowlingWkts = bwWkts;
            p.bestBowlingRuns = bwRuns;
          }

          const mPerf = getMatchPerf(bw.name, bowlTeam);
          if (mPerf) {
            mPerf.bowling = {
              overs: `${bwOvers}.${bwBalls}`,
              maidens: bwMaidens,
              runs: bwRuns,
              wickets: bwWkts,
              econ: totalBalls > 0 ? ((bwRuns / totalBalls) * 6).toFixed(2) : "0.00"
            };
          }
        });
      });

      // Award tracking
      if (awards) {
        if (awards.potm?.name) {
          const p = getOrCreatePlayer(awards.potm.name, awards.potm.team);
          if (p) p.potmCount += 1;
        }
        if (awards.bestBatter?.name) {
          const p = getOrCreatePlayer(awards.bestBatter.name, awards.bestBatter.team);
          if (p) p.bestBatterCount += 1;
        }
        if (awards.bestBowler?.name) {
          const p = getOrCreatePlayer(awards.bestBowler.name, awards.bestBowler.team);
          if (p) p.bestBowlerCount += 1;
        }
      }

      // Compile match snapshot log for each participating player
      currentMatchPerfs.forEach((perf, key) => {
        const pObj = perf.player;
        const isPotm = awards?.potm?.name && awards.potm.name.toLowerCase().trim() === pObj.name.toLowerCase().trim();
        const isBestBatter = awards?.bestBatter?.name && awards.bestBatter.name.toLowerCase().trim() === pObj.name.toLowerCase().trim();
        const isBestBowler = awards?.bestBowler?.name && awards.bestBowler.name.toLowerCase().trim() === pObj.name.toLowerCase().trim();

        pObj.matchLogs.unshift({
          matchId: mId,
          tournament: tourneyName,
          ground: ground,
          date: matchDate,
          teams: `${tA} vs ${tB}`,
          result: resultText,
          batting: perf.batting,
          bowling: perf.bowling,
          fielding: {
            catches: perf.catches,
            runOuts: perf.runOuts,
            stumpings: perf.stumpings
          },
          isPotm: !!isPotm,
          isBestBatter: !!isBestBatter,
          isBestBowler: !!isBestBowler
        });
      });
    });

    // Compute derived rates for all players
    const results = [];
    playerMap.forEach(p => {
      const matchesPlayed = p.matchIds.size;
      const matchesBowled = p.matchesBowledIds.size;

      // Batting calculations
      const batAvg = p.dismissals > 0 
        ? (p.runs / p.dismissals).toFixed(2) 
        : (p.runs > 0 ? `${p.runs.toFixed(2)}*` : "0.00");
      const batAvgNum = p.dismissals > 0 ? (p.runs / p.dismissals) : p.runs;
      const strikeRate = p.balls > 0 ? ((p.runs / p.balls) * 100).toFixed(2) : "0.00";
      const strikeRateNum = p.balls > 0 ? (p.runs / p.balls) * 100 : 0;
      const hsDisplay = p.highestScore > 0 ? `${p.highestScore}${p.isHighestScoreNotOut ? '*' : ''}` : "0";
      const boundaryPct = p.runs > 0 ? (((p.fours * 4 + p.sixes * 6) / p.runs) * 100).toFixed(1) + "%" : "0%";

      // Bowling calculations
      const oversInt = Math.floor(p.ballsBowled / 6);
      const oversRem = p.ballsBowled % 6;
      const oversDisplay = `${oversInt}.${oversRem}`;
      const economy = p.ballsBowled > 0 ? ((p.runsConceded / p.ballsBowled) * 6).toFixed(2) : "0.00";
      const economyNum = p.ballsBowled > 0 ? (p.runsConceded / p.ballsBowled) * 6 : 999;
      const bowlAvg = p.wickets > 0 ? (p.runsConceded / p.wickets).toFixed(2) : (p.runsConceded > 0 ? "—" : "0.00");
      const bowlAvgNum = p.wickets > 0 ? (p.runsConceded / p.wickets) : 999;
      const bbiDisplay = p.bestBowlingWkts > 0 ? `${p.bestBowlingWkts}/${p.bestBowlingRuns}` : "-";

      // Fielding totals
      const totalDismissals = p.catches + p.runOuts + p.stumpings;

      // Auto-assign role if default
      if (p.role === "Batter" || !p.role) {
        if (p.wickets >= 3 && p.runs >= 30) p.role = "All-Rounder";
        else if (p.wickets >= 3) p.role = "Bowler";
        else if (p.stumpings >= 1) p.role = "Wicket Keeper";
        else p.role = "Batsman";
      }

      results.push({
        ...p,
        matchesPlayed,
        matchesBowled,
        batAvg,
        batAvgNum,
        strikeRate,
        strikeRateNum,
        hsDisplay,
        boundaryPct,
        oversDisplay,
        economy,
        economyNum,
        bowlAvg,
        bowlAvgNum,
        bbiDisplay,
        totalDismissals
      });
    });

    return results;
  }

  // Populate Tournament Select Dropdown
  function populateStatsTournamentsDropdown() {
    const select = document.getElementById("statsTournamentSelect");
    if (!select) return;

    const history = getMatchHistoryList();
    const tourneys = new Set();
    history.forEach(m => {
      if (m.tournament && m.tournament.trim()) {
        tourneys.add(m.tournament.trim());
      }
    });

    const currentVal = select.value || "all";
    let html = `<option value="all" ${currentVal === "all" ? "selected" : ""}>All Tournaments</option>`;
    tourneys.forEach(t => {
      html += `<option value="${t}" ${currentVal === t ? "selected" : ""}>${t}</option>`;
    });

    select.innerHTML = html;
  }

  // Populate dynamic sort dropdown options based on active category
  function updateStatsSortOptions() {
    const sortSelect = document.getElementById("statsSortSelect");
    if (!sortSelect) return;

    let options = [];
    if (activeStatsCategory === "rankings") {
      options = [
        { val: "default", label: "Overview Rankings" },
        { val: "runs", label: "Most Runs" },
        { val: "wickets", label: "Most Wickets" },
        { val: "sixes", label: "Most Sixes" }
      ];
    } else if (activeStatsCategory === "batting") {
      options = [
        { val: "runs", label: "Total Runs (High to Low)" },
        { val: "avg", label: "Batting Average" },
        { val: "sr", label: "Strike Rate" },
        { val: "hs", label: "Highest Score" },
        { val: "sixes", label: "Most 6s" },
        { val: "fours", label: "Most 4s" },
        { val: "inns", label: "Innings Played" }
      ];
    } else if (activeStatsCategory === "bowling") {
      options = [
        { val: "wickets", label: "Most Wickets (High to Low)" },
        { val: "economy", label: "Best Economy (Low to High)" },
        { val: "avg", label: "Best Bowling Avg" },
        { val: "overs", label: "Overs Bowled" },
        { val: "maidens", label: "Most Maidens" }
      ];
    } else if (activeStatsCategory === "fielding") {
      options = [
        { val: "total", label: "Total Dismissals" },
        { val: "catches", label: "Most Catches" },
        { val: "runOuts", label: "Most Run Outs" },
        { val: "stumpings", label: "Most Stumpings" }
      ];
    } else {
      options = [
        { val: "name", label: "Player Name (A-Z)" },
        { val: "runs", label: "Most Runs" },
        { val: "wickets", label: "Most Wickets" },
        { val: "matches", label: "Matches Played" }
      ];
    }

    sortSelect.innerHTML = options.map(o => `
      <option value="${o.val}" ${activeStatsSort === o.val ? "selected" : ""}>${o.label}</option>
    `).join("");
  }

  // Render Podium Layout for Top 3 Players
  function renderPodiumHtml(top3Players, isBowling = false) {
    if (!top3Players || top3Players.length === 0) {
      return `<div style="grid-column:1/-1;text-align:center;color:#64748b;font-size:12px;padding:12px;">No leaderboard players recorded yet.</div>`;
    }

    const first = top3Players[0];
    const second = top3Players[1] || null;
    const third = top3Players[2] || null;

    function renderCard(p, rank, badgeClass, crownIcon) {
      if (!p) {
        return `
          <div class="podium-card" style="opacity:0.4;">
            <span class="podium-rank-badge ${badgeClass}">#${rank}</span>
            <div class="podium-avatar-wrapper"><div class="podium-avatar">-</div></div>
            <div class="podium-player-name">--</div>
            <div class="podium-metric-box"><span class="podium-metric-val">--</span></div>
          </div>
        `;
      }

      const inits = getPlayerInitials(p.name);
      const metricVal = isBowling 
        ? `${p.wickets} <small style="font-size:10px;">wkts</small>` 
        : `${p.runs} <small style="font-size:10px;">runs</small>`;
      const subMetric = isBowling 
        ? `Econ: ${p.economy}` 
        : `SR: ${p.strikeRate}`;

      return `
        <div class="podium-card ${rank === 1 ? 'podium-rank-1' : ''}" onclick="openPlayerStatsModal('${p.name.replace(/'/g, "\\'")}')">
          <span class="podium-rank-badge ${badgeClass}">#${rank}</span>
          <div class="podium-avatar-wrapper">
            <div class="podium-avatar">${inits}</div>
            ${crownIcon ? `<span class="podium-cap-crown">${crownIcon}</span>` : ''}
          </div>
          <div class="podium-player-name" title="${p.name}">${p.name}</div>
          <div class="podium-player-team">${p.team}</div>
          <div class="podium-metric-box">
            <div class="podium-metric-val ${isBowling ? 'purple-metric-val' : ''}">${metricVal}</div>
            <span class="podium-metric-sub">${subMetric}</span>
          </div>
        </div>
      `;
    }

    // Render Order: #2 on left, #1 in center, #3 on right
    let html = "";
    html += renderCard(second, 2, "badge-silver", "");
    html += renderCard(first, 1, "badge-gold", isBowling ? "⚡" : "👑");
    html += renderCard(third, 3, "badge-bronze", "");

    return html;
  }

  // Render Mini List for Ranks 4 to 10
  function renderMiniListHtml(rankedList, isBowling = false) {
    if (!rankedList || rankedList.length <= 3) {
      return "";
    }

    const subList = rankedList.slice(3, 10);
    return subList.map((p, idx) => {
      const rank = idx + 4;
      const inits = getPlayerInitials(p.name);
      const mainVal = isBowling ? `${p.wickets} Wkts` : `${p.runs} Runs`;
      const subVal = isBowling ? `Econ: ${p.economy} • BBI: ${p.bbiDisplay}` : `Avg: ${p.batAvg} • SR: ${p.strikeRate}`;

      return `
        <div class="ranking-row-item" onclick="openPlayerStatsModal('${p.name.replace(/'/g, "\\'")}')">
          <div class="rank-item-left">
            <span class="rank-number-chip">#${rank}</span>
            <div class="rank-player-avatar">${inits}</div>
            <div class="rank-player-meta">
              <div class="rank-player-name">${p.name}</div>
              <div class="rank-player-team-role">${p.team} • ${p.role}</div>
            </div>
          </div>
          <div class="rank-item-right">
            <div class="rank-main-val ${isBowling ? 'purple-text' : 'text-orange'}">${mainVal}</div>
            <div class="rank-sub-val">${subVal}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Specialized Ranking list (Sixes, Fours, Avg, Economy)
  function renderSpecialListHtml(list, metricKey, isAsc = false, suffix = "") {
    if (!list || list.length === 0) {
      return `<div style="text-align:center;color:#64748b;font-size:11px;padding:6px;">No data</div>`;
    }

    return list.slice(0, 4).map((p, idx) => `
      <div class="special-list-row" onclick="openPlayerStatsModal('${p.name.replace(/'/g, "\\'")}')">
        <div class="special-player-info">
          <span class="special-rank-num">#${idx + 1}</span>
          <span class="special-player-text" title="${p.name}">${p.name}</span>
        </div>
        <span class="special-val-badge">${p[metricKey]}${suffix}</span>
      </div>
    `).join("");
  }

  // Render Pane 1: Rankings & Leaderboards
  function renderStatsRankingsPane(players) {
    const batPodium = document.getElementById("battingPodiumContainer");
    const batList = document.getElementById("battingRankingsList");
    const bowlPodium = document.getElementById("bowlingPodiumContainer");
    const bowlList = document.getElementById("bowlingRankingsList");

    const sixesListEl = document.getElementById("mostSixesList");
    const foursListEl = document.getElementById("mostFoursList");
    const avgListEl = document.getElementById("bestAvgList");
    const econListEl = document.getElementById("bestEconList");

    // 1. Top Run Scorers (Orange Cap)
    const runScorers = [...players].sort((a, b) => b.runs - a.runs || b.strikeRateNum - a.strikeRateNum);
    if (batPodium) batPodium.innerHTML = renderPodiumHtml(runScorers.slice(0, 3), false);
    if (batList) batList.innerHTML = renderMiniListHtml(runScorers, false);

    // 2. Top Wicket Takers (Purple Cap)
    const wicketTakers = [...players].sort((a, b) => b.wickets - a.wickets || a.economyNum - b.economyNum);
    if (bowlPodium) bowlPodium.innerHTML = renderPodiumHtml(wicketTakers.slice(0, 3), true);
    if (bowlList) bowlList.innerHTML = renderMiniListHtml(wicketTakers, true);

    // 3. Most Sixes
    const sixHitters = [...players].filter(p => p.sixes > 0).sort((a, b) => b.sixes - a.sixes || b.runs - a.runs);
    if (sixesListEl) sixesListEl.innerHTML = renderSpecialListHtml(sixHitters, "sixes", false, " 6s");

    // 4. Most Fours
    const fourHitters = [...players].filter(p => p.fours > 0).sort((a, b) => b.fours - a.fours || b.runs - a.runs);
    if (foursListEl) foursListEl.innerHTML = renderSpecialListHtml(fourHitters, "fours", false, " 4s");

    // 5. Best Batting Average (Min 1 innings)
    const bestAvg = [...players].filter(p => p.innings > 0).sort((a, b) => b.batAvgNum - a.batAvgNum || b.runs - a.runs);
    if (avgListEl) avgListEl.innerHTML = renderSpecialListHtml(bestAvg, "batAvg", false, "");

    // 6. Best Economy (Min 1 over bowled)
    const bestEcon = [...players].filter(p => p.ballsBowled >= 6).sort((a, b) => a.economyNum - b.economyNum || b.wickets - a.wickets);
    if (econListEl) econListEl.innerHTML = renderSpecialListHtml(bestEcon, "economy", true, "");
  }

  // Render Pane 2: Full Batting Stats Table
  function renderStatsBattingPane(players) {
    const tableBody = document.getElementById("battingTableBody");
    const countEl = document.getElementById("battingPlayersCount");
    if (!tableBody) return;

    let sorted = [...players];
    if (activeStatsSort === "avg") sorted.sort((a, b) => b.batAvgNum - a.batAvgNum);
    else if (activeStatsSort === "sr") sorted.sort((a, b) => b.strikeRateNum - a.strikeRateNum);
    else if (activeStatsSort === "hs") sorted.sort((a, b) => b.highestScore - a.highestScore);
    else if (activeStatsSort === "sixes") sorted.sort((a, b) => b.sixes - a.sixes);
    else if (activeStatsSort === "fours") sorted.sort((a, b) => b.fours - a.fours);
    else if (activeStatsSort === "inns") sorted.sort((a, b) => b.innings - a.innings);
    else sorted.sort((a, b) => b.runs - a.runs || b.strikeRateNum - a.strikeRateNum);

    if (countEl) countEl.textContent = `${sorted.length} Players`;

    if (sorted.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="12" style="text-align:center;padding:24px;color:#64748b;">No batting statistics found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = sorted.map(p => `
      <tr onclick="openPlayerStatsModal('${p.name.replace(/'/g, "\\'")}')">
        <td class="sticky-col">
          <div class="table-player-cell">
            <div class="table-player-avatar">${getPlayerInitials(p.name)}</div>
            <span class="table-player-name">${p.name}</span>
          </div>
        </td>
        <td style="text-align:left;color:#94a3b8;">${p.team}</td>
        <td>${p.matchesPlayed}</td>
        <td>${p.innings}</td>
        <td><strong class="text-orange" style="font-size:13px;">${p.runs}</strong></td>
        <td>${p.hsDisplay}</td>
        <td>${p.balls}</td>
        <td>${p.fours}</td>
        <td>${p.sixes}</td>
        <td>${p.batAvg}</td>
        <td>${p.strikeRate}</td>
        <td style="color:${p.ducks > 0 ? '#ef4444' : '#94a3b8'};">${p.ducks}</td>
      </tr>
    `).join("");
  }

  // Render Pane 3: Full Bowling Stats Table
  function renderStatsBowlingPane(players) {
    const tableBody = document.getElementById("bowlingTableBody");
    const countEl = document.getElementById("bowlingPlayersCount");
    if (!tableBody) return;

    let sorted = [...players];
    if (activeStatsSort === "economy") sorted.sort((a, b) => a.economyNum - b.economyNum);
    else if (activeStatsSort === "avg") sorted.sort((a, b) => a.bowlAvgNum - b.bowlAvgNum);
    else if (activeStatsSort === "overs") sorted.sort((a, b) => b.ballsBowled - a.ballsBowled);
    else if (activeStatsSort === "maidens") sorted.sort((a, b) => b.maidens - a.maidens);
    else sorted.sort((a, b) => b.wickets - a.wickets || a.economyNum - b.economyNum);

    if (countEl) countEl.textContent = `${sorted.length} Players`;

    if (sorted.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:24px;color:#64748b;">No bowling statistics found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = sorted.map(p => `
      <tr onclick="openPlayerStatsModal('${p.name.replace(/'/g, "\\'")}')">
        <td class="sticky-col">
          <div class="table-player-cell">
            <div class="table-player-avatar">${getPlayerInitials(p.name)}</div>
            <span class="table-player-name">${p.name}</span>
          </div>
        </td>
        <td style="text-align:left;color:#94a3b8;">${p.team}</td>
        <td>${p.matchesPlayed}</td>
        <td>${p.oversDisplay}</td>
        <td>${p.maidens}</td>
        <td>${p.runsConceded}</td>
        <td><strong class="purple-text" style="font-size:13px;">${p.wickets}</strong></td>
        <td>${p.bbiDisplay}</td>
        <td>${p.economy}</td>
        <td>${p.bowlAvg}</td>
      </tr>
    `).join("");
  }

  // Render Pane 4: Full Fielding Stats Table
  function renderStatsFieldingPane(players) {
    const tableBody = document.getElementById("fieldingTableBody");
    const countEl = document.getElementById("fieldingPlayersCount");
    if (!tableBody) return;

    let sorted = [...players];
    if (activeStatsSort === "catches") sorted.sort((a, b) => b.catches - a.catches);
    else if (activeStatsSort === "runOuts") sorted.sort((a, b) => b.runOuts - a.runOuts);
    else if (activeStatsSort === "stumpings") sorted.sort((a, b) => b.stumpings - a.stumpings);
    else sorted.sort((a, b) => b.totalDismissals - a.totalDismissals);

    if (countEl) countEl.textContent = `${sorted.length} Players`;

    if (sorted.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#64748b;">No fielding statistics found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = sorted.map(p => `
      <tr onclick="openPlayerStatsModal('${p.name.replace(/'/g, "\\'")}')">
        <td class="sticky-col">
          <div class="table-player-cell">
            <div class="table-player-avatar">${getPlayerInitials(p.name)}</div>
            <span class="table-player-name">${p.name}</span>
          </div>
        </td>
        <td style="text-align:left;color:#94a3b8;">${p.team}</td>
        <td>${p.matchesPlayed}</td>
        <td>${p.catches}</td>
        <td>${p.runOuts}</td>
        <td>${p.stumpings}</td>
        <td><strong class="text-orange">${p.totalDismissals}</strong></td>
      </tr>
    `).join("");
  }

  // Render Pane 5: Players Directory Grid
  function renderStatsDirectoryPane(players) {
    const grid = document.getElementById("playersDirectoryGrid");
    if (!grid) return;

    let sorted = [...players];
    if (activeStatsSort === "runs") sorted.sort((a, b) => b.runs - a.runs);
    else if (activeStatsSort === "wickets") sorted.sort((a, b) => b.wickets - a.wickets);
    else if (activeStatsSort === "matches") sorted.sort((a, b) => b.matchesPlayed - a.matchesPlayed);
    else sorted.sort((a, b) => a.name.localeCompare(b.name));

    if (sorted.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#64748b;padding:30px;">No players found in directory.</div>`;
      return;
    }

    grid.innerHTML = sorted.map(p => `
      <div class="player-dir-card" onclick="openPlayerStatsModal('${p.name.replace(/'/g, "\\'")}')">
        <div class="player-dir-top">
          <div class="player-dir-avatar">${getPlayerInitials(p.name)}</div>
          <div class="player-dir-info">
            <div class="player-dir-name" title="${p.name}">${p.name}</div>
            <div class="player-dir-role">${p.role}</div>
            <div class="player-dir-team">${p.team}</div>
          </div>
        </div>
        <div class="player-dir-stats-pills">
          <div class="dir-pill-item">
            <span class="dir-pill-lbl">Runs</span>
            <span class="dir-pill-val text-orange">${p.runs}</span>
          </div>
          <div class="dir-pill-item">
            <span class="dir-pill-lbl">Wkts</span>
            <span class="dir-pill-val purple-text">${p.wickets}</span>
          </div>
        </div>
      </div>
    `).join("");
  }

  // Master Render Function for Player Statistics Screen
  function renderPlayerStatsScreen() {
    populateStatsTournamentsDropdown();
    updateStatsSortOptions();

    const allPlayers = calculateAllPlayerStats(activeStatsScope, activeStatsTournament);

    // Apply Search Filter
    let filtered = allPlayers;
    if (statsSearchQuery) {
      const q = statsSearchQuery.toLowerCase();
      filtered = allPlayers.filter(p => p.name.toLowerCase().includes(q) || (p.team && p.team.toLowerCase().includes(q)));
    }

    // Toggle Panes
    const paneRankings = document.getElementById("statsPaneRankings");
    const paneBatting = document.getElementById("statsPaneBatting");
    const paneBowling = document.getElementById("statsPaneBowling");
    const paneFielding = document.getElementById("statsPaneFielding");
    const paneDirectory = document.getElementById("statsPaneDirectory");
    const emptyState = document.getElementById("statsEmptyState");

    [paneRankings, paneBatting, paneBowling, paneFielding, paneDirectory].forEach(el => {
      if (el) el.style.display = "none";
    });

    if (filtered.length === 0 && allPlayers.length > 0) {
      if (emptyState) emptyState.style.display = "block";
    } else {
      if (emptyState) emptyState.style.display = "none";

      if (activeStatsCategory === "rankings") {
        if (paneRankings) paneRankings.style.display = "block";
        renderStatsRankingsPane(filtered);
      } else if (activeStatsCategory === "batting") {
        if (paneBatting) paneBatting.style.display = "block";
        renderStatsBattingPane(filtered);
      } else if (activeStatsCategory === "bowling") {
        if (paneBowling) paneBowling.style.display = "block";
        renderStatsBowlingPane(filtered);
      } else if (activeStatsCategory === "fielding") {
        if (paneFielding) paneFielding.style.display = "block";
        renderStatsFieldingPane(filtered);
      } else if (activeStatsCategory === "directory") {
        if (paneDirectory) paneDirectory.style.display = "grid";
        renderStatsDirectoryPane(filtered);
      }
    }
  }

  // Open Complete Player Statistics Modal
  window.openPlayerStatsModal = function (playerNameOrObj) {
    let pName = typeof playerNameOrObj === "string" ? playerNameOrObj : playerNameOrObj?.name;
    if (!pName) return;

    const allStats = calculateAllPlayerStats("all", "all");
    let p = allStats.find(item => item.name.toLowerCase().trim() === pName.toLowerCase().trim());

    if (!p) {
      // Create ad-hoc profile
      p = {
        name: pName,
        team: "Yuva XI",
        role: "Player",
        jersey: "#18",
        battingStyle: "Right-hand Bat",
        bowlingStyle: "Right-arm Medium",
        matchesPlayed: 0,
        innings: 0,
        runs: 0,
        highestScore: 0,
        hsDisplay: "0",
        balls: 0,
        fours: 0,
        sixes: 0,
        batAvg: "0.00",
        strikeRate: "0.00",
        ducks: 0,
        fifties: 0,
        hundreds: 0,
        boundaryPct: "0%",
        matchesBowled: 0,
        oversDisplay: "0.0",
        maidens: 0,
        runsConceded: 0,
        wickets: 0,
        bbiDisplay: "-",
        economy: "0.00",
        bowlAvg: "0.00",
        catches: 0,
        runOuts: 0,
        stumpings: 0,
        totalDismissals: 0,
        matchLogs: []
      };
    }

    currentViewingPlayer = p;
    const modal = document.getElementById("playerStatsDetailModal");
    if (!modal) return;

    // Header & Hero
    const headerRole = document.getElementById("pStatsHeaderRole");
    const headerName = document.getElementById("pStatsHeaderName");
    const avatarEl = document.getElementById("pStatsAvatar");
    const jerseyEl = document.getElementById("pStatsJersey");
    const nameEl = document.getElementById("pStatsName");
    const teamEl = document.getElementById("pStatsTeam");
    const roleEl = document.getElementById("pStatsRole");
    const stylesEl = document.getElementById("pStatsStyles");

    if (headerRole) headerRole.textContent = p.role ? p.role.toUpperCase() : "PLAYER PROFILE";
    if (headerName) headerName.innerHTML = `<i class="fa-solid fa-id-card text-orange"></i> ${p.name}`;
    if (avatarEl) avatarEl.textContent = getPlayerInitials(p.name);
    if (jerseyEl) jerseyEl.textContent = p.jersey || "#18";
    if (nameEl) nameEl.textContent = p.name;
    if (teamEl) teamEl.textContent = p.team;
    if (roleEl) roleEl.textContent = p.role;
    if (stylesEl) stylesEl.textContent = `${p.battingStyle} • ${p.bowlingStyle}`;

    // Quick Metrics
    const qMat = document.getElementById("pStatsQuickMat");
    const qRuns = document.getElementById("pStatsQuickRuns");
    const qWkts = document.getElementById("pStatsQuickWkts");
    const qCatches = document.getElementById("pStatsQuickCatches");

    if (qMat) qMat.textContent = p.matchesPlayed;
    if (qRuns) qRuns.textContent = p.runs;
    if (qWkts) qWkts.textContent = p.wickets;
    if (qCatches) qCatches.textContent = p.catches;

    // 1. Batting Statistics Box
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt("pStatBatMat", p.matchesPlayed);
    setTxt("pStatBatInns", p.innings);
    setTxt("pStatBatRuns", p.runs);
    setTxt("pStatBatHS", p.hsDisplay);
    setTxt("pStatBatBF", p.balls);
    setTxt("pStatBat4s", p.fours);
    setTxt("pStatBat6s", p.sixes);
    setTxt("pStatBatAvg", p.batAvg);
    setTxt("pStatBatSR", p.strikeRate);
    setTxt("pStatBatDucks", p.ducks);
    setTxt("pStatBatMilestones", `${p.fifties} / ${p.hundreds}`);
    setTxt("pStatBatBoundaryPct", p.boundaryPct);

    // 2. Bowling Statistics Box
    setTxt("pStatBowlMat", p.matchesBowled);
    setTxt("pStatBowlOvers", p.oversDisplay);
    setTxt("pStatBowlMaidens", p.maidens);
    setTxt("pStatBowlRuns", p.runsConceded);
    setTxt("pStatBowlWkts", p.wickets);
    setTxt("pStatBowlBBI", p.bbiDisplay);
    setTxt("pStatBowlEcon", p.economy);
    setTxt("pStatBowlAvg", p.bowlAvg);

    // 3. Fielding Statistics Box
    setTxt("pStatFieldCatches", p.catches);
    setTxt("pStatFieldRunOuts", p.runOuts);
    setTxt("pStatFieldStumpings", p.stumpings);
    setTxt("pStatFieldTotal", p.totalDismissals);

    // 4. Match-by-Match Logs Tab
    const matchLogsList = document.getElementById("pStatsMatchLogsList");
    if (matchLogsList) {
      if (!p.matchLogs || p.matchLogs.length === 0) {
        matchLogsList.innerHTML = `
          <div style="text-align:center;padding:24px;color:#64748b;font-size:12px;">
            No match performances logged for this player yet.
          </div>
        `;
      } else {
        matchLogsList.innerHTML = p.matchLogs.map(m => {
          let batSnippet = "";
          if (m.batting) {
            batSnippet = `
              <div class="perf-chip perf-chip-bat">
                <i class="fa-solid fa-baseball-bat-ball"></i>
                <span>${m.batting.runs} (${m.batting.balls}b, ${m.batting.fours}x4, ${m.batting.sixes}x6) • ${m.batting.dismissal}</span>
              </div>
            `;
          }

          let bowlSnippet = "";
          if (m.bowling) {
            bowlSnippet = `
              <div class="perf-chip perf-chip-bowl">
                <i class="fa-solid fa-bullseye"></i>
                <span>${m.bowling.overs} ov, ${m.bowling.maidens}M, ${m.bowling.runs}R, ${m.bowling.wickets}W (Econ: ${m.bowling.econ})</span>
              </div>
            `;
          }

          let fieldSnippet = "";
          if (m.fielding && (m.fielding.catches > 0 || m.fielding.runOuts > 0 || m.fielding.stumpings > 0)) {
            const parts = [];
            if (m.fielding.catches > 0) parts.push(`${m.fielding.catches} Catch`);
            if (m.fielding.runOuts > 0) parts.push(`${m.fielding.runOuts} RO`);
            if (m.fielding.stumpings > 0) parts.push(`${m.fielding.stumpings} St`);
            fieldSnippet = `
              <div class="perf-chip perf-chip-field">
                <i class="fa-solid fa-hands"></i>
                <span>${parts.join(", ")}</span>
              </div>
            `;
          }

          return `
            <div class="p-match-log-card">
              <div class="p-match-log-top">
                <div class="p-match-opp">${m.teams} <small style="color:#94a3b8;">(${m.tournament})</small></div>
                <div class="p-match-date">${m.date}</div>
              </div>
              <div class="p-match-perf-row">
                ${batSnippet}
                ${bowlSnippet}
                ${fieldSnippet}
                ${m.isPotm ? '<span class="perf-potm-tag"><i class="fa-solid fa-crown"></i> POTM</span>' : ''}
              </div>
              <div style="font-size:10.5px;color:#94a3b8;margin-top:2px;">
                <i class="fa-solid fa-trophy" style="font-size:9.5px;color:#f59e0b;"></i> ${m.result}
              </div>
            </div>
          `;
        }).join("");
      }
    }

    // Default to Overview Tab
    activePlayerDetailTab = "overview";
    document.querySelectorAll(".pstats-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.ptab === "overview");
    });
    const pPaneOverview = document.getElementById("pPaneOverview");
    const pPaneMatches = document.getElementById("pPaneMatches");
    if (pPaneOverview) pPaneOverview.style.display = "block";
    if (pPaneMatches) pPaneMatches.style.display = "none";

    modal.style.display = "flex";
  };

  // Close Player Stats Modal
  function closePlayerStatsModal() {
    const modal = document.getElementById("playerStatsDetailModal");
    if (modal) modal.style.display = "none";
  }

  const playerStatsDetailCloseBtn = document.getElementById("playerStatsDetailCloseBtn");
  if (playerStatsDetailCloseBtn) {
    playerStatsDetailCloseBtn.addEventListener("click", closePlayerStatsModal);
  }

  const btnClosePlayerProfile = document.getElementById("btnClosePlayerProfile");
  if (btnClosePlayerProfile) {
    btnClosePlayerProfile.addEventListener("click", closePlayerStatsModal);
  }

  const playerStatsDetailModal = document.getElementById("playerStatsDetailModal");
  if (playerStatsDetailModal) {
    playerStatsDetailModal.addEventListener("click", (e) => {
      if (e.target === playerStatsDetailModal) closePlayerStatsModal();
    });
  }

  // Modal Detail Tabs Switching
  const pstatsTabBtns = document.querySelectorAll(".pstats-tab-btn");
  pstatsTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      pstatsTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.ptab;
      const pPaneOverview = document.getElementById("pPaneOverview");
      const pPaneMatches = document.getElementById("pPaneMatches");

      if (tab === "overview") {
        if (pPaneOverview) pPaneOverview.style.display = "block";
        if (pPaneMatches) pPaneMatches.style.display = "none";
      } else {
        if (pPaneOverview) pPaneOverview.style.display = "none";
        if (pPaneMatches) pPaneMatches.style.display = "block";
      }
    });
  });

  // Share Player Profile Button
  const btnSharePlayerProfile = document.getElementById("btnSharePlayerProfile");
  if (btnSharePlayerProfile) {
    btnSharePlayerProfile.addEventListener("click", () => {
      if (!currentViewingPlayer) return;
      const p = currentViewingPlayer;
      const shareText = `🏏 CRIC YUVA PLAYER PROFILE 🏏\n${p.name} (${p.team})\nRole: ${p.role}\nMatches: ${p.matchesPlayed} | Runs: ${p.runs} (HS: ${p.hsDisplay}, Avg: ${p.batAvg}, SR: ${p.strikeRate})\nWickets: ${p.wickets} (BBI: ${p.bbiDisplay}, Econ: ${p.economy})\nCatches: ${p.catches}\n\nTracked via Cric Yuva Cricket App.`;

      if (navigator.share) {
        navigator.share({
          title: `${p.name} - Cric Yuva Stats`,
          text: shareText
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(shareText).then(() => {
          alert(`Player profile copied to clipboard:\n\n${shareText}`);
        });
      }
    });
  }

  // Back Button from Screen 10
  const statsBackButton = document.getElementById("statsBackButton");
  if (statsBackButton) {
    statsBackButton.addEventListener("click", () => {
      showScreen("screen5");
    });
  }

  // Refresh Stats Button
  const btnRefreshStats = document.getElementById("btnRefreshStats");
  if (btnRefreshStats) {
    btnRefreshStats.addEventListener("click", () => {
      const icon = btnRefreshStats.querySelector("i");
      if (icon) icon.classList.add("fa-spin");
      setTimeout(() => {
        if (icon) icon.classList.remove("fa-spin");
        renderPlayerStatsScreen();
      }, 350);
    });
  }

  // Category Tabs Clicking on Screen 10
  const statsCatTabs = document.querySelectorAll(".stats-cat-tab");
  statsCatTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      statsCatTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeStatsCategory = tab.dataset.cat;
      activeStatsSort = "default";
      renderPlayerStatsScreen();
    });
  });

  // Scope Chips (All Time / Recent)
  const statsScopeChips = document.querySelectorAll(".stats-scope-chip");
  statsScopeChips.forEach(chip => {
    chip.addEventListener("click", () => {
      statsScopeChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeStatsScope = chip.dataset.scope || "all";
      renderPlayerStatsScreen();
    });
  });

  // Tournament Select Dropdown Change
  const statsTournamentSelect = document.getElementById("statsTournamentSelect");
  if (statsTournamentSelect) {
    statsTournamentSelect.addEventListener("change", () => {
      activeStatsTournament = statsTournamentSelect.value || "all";
      renderPlayerStatsScreen();
    });
  }

  // Sort Dropdown Change
  const statsSortSelect = document.getElementById("statsSortSelect");
  if (statsSortSelect) {
    statsSortSelect.addEventListener("change", () => {
      activeStatsSort = statsSortSelect.value || "default";
      renderPlayerStatsScreen();
    });
  }

  // Search Field Input & Clear
  const statsSearchInput = document.getElementById("statsSearchInput");
  const statsClearSearchBtn = document.getElementById("statsClearSearchBtn");

  if (statsSearchInput) {
    statsSearchInput.addEventListener("input", () => {
      statsSearchQuery = statsSearchInput.value.trim();
      if (statsClearSearchBtn) {
        statsClearSearchBtn.style.display = statsSearchQuery ? "block" : "none";
      }
      renderPlayerStatsScreen();
    });
  }

  if (statsClearSearchBtn) {
    statsClearSearchBtn.addEventListener("click", () => {
      if (statsSearchInput) statsSearchInput.value = "";
      statsSearchQuery = "";
      statsClearSearchBtn.style.display = "none";
      renderPlayerStatsScreen();
    });
  }

  // Reset Filters Button on Empty State
  const btnStatsResetFilters = document.getElementById("btnStatsResetFilters");
  if (btnStatsResetFilters) {
    btnStatsResetFilters.addEventListener("click", () => {
      statsSearchQuery = "";
      if (statsSearchInput) statsSearchInput.value = "";
      if (statsClearSearchBtn) statsClearSearchBtn.style.display = "none";
      activeStatsScope = "all";
      activeStatsTournament = "all";
      statsScopeChips.forEach(c => c.classList.toggle("active", c.dataset.scope === "all"));
      if (statsTournamentSelect) statsTournamentSelect.value = "all";
      renderPlayerStatsScreen();
    });
  }

  // Bottom Navigation Bar on Screen 10
  const navHomeFromStats = document.getElementById("navHomeFromStats");
  if (navHomeFromStats) {
    navHomeFromStats.addEventListener("click", () => showScreen("screen5"));
  }

  const navMatchesFromStats = document.getElementById("navMatchesFromStats");
  if (navMatchesFromStats) {
    navMatchesFromStats.addEventListener("click", () => {
      renderMatchHistoryScreen();
      showScreen("screen9");
    });
  }

  const centerPlusBtnStats = document.getElementById("centerPlusBtnStats");
  if (centerPlusBtnStats) {
    centerPlusBtnStats.addEventListener("click", () => {
      openStartMatchSetup();
    });
  }

  const navMenuFromStats = document.getElementById("navMenuFromStats");
  if (navMenuFromStats) {
    navMenuFromStats.addEventListener("click", openMenuDrawer);
  }

  // Connect player click in My Team to Player Stats Profile modal
  const teamPlayersContainer = document.getElementById("playersListContainer");
  if (teamPlayersContainer) {
    teamPlayersContainer.addEventListener("click", (e) => {
      const card = e.target.closest(".player-card-item");
      if (card && !e.target.closest(".player-action-icon-btn")) {
        const pId = card.dataset.playerId;
        const myTeam = getMyTeamData();
        const player = myTeam.players.find(p => p.id === pId);
        if (player) {
          openPlayerStatsModal(player.name);
        }
      }
    });
  }

  // =========================================================================
  // TOURNAMENT MANAGEMENT SYSTEM ENGINE & CONTROLLERS (SCREEN 11)
  // =========================================================================

  const TOURNAMENT_STORAGE_KEY = "cricYuvaTournaments";
  let activeTournamentId = null;
  let activeTourneyFilterStatus = "all";
  let activeTourneyFilterFormat = "all";
  let activeTourneySearchQuery = "";
  let activeTourneyDetailTab = "tOverview";
  let activeTourneyStatsCategory = "batting";
  let activeTourneyFixtureFilter = "all";
  let activeTourneyGroupTab = "all";
  let wizardSelectedTeams = [];

  // 1. STORAGE ACCESSORS & DATA SEEDING
  function getTournamentsList() {
    try {
      const data = localStorage.getItem(TOURNAMENT_STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Error reading tournaments from localStorage:", e);
    }
    const seeded = seedDefaultTournaments();
    saveTournamentsList(seeded);
    return seeded;
  }

  function saveTournamentsList(list) {
    try {
      localStorage.setItem(TOURNAMENT_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("Error writing tournaments to localStorage:", e);
    }
  }

  function getTournamentById(id) {
    const list = getTournamentsList();
    return list.find(t => t.id === id) || null;
  }

  function saveTournament(tourney) {
    if (!tourney || !tourney.id) return;
    const list = getTournamentsList();
    const idx = list.findIndex(t => t.id === tourney.id);
    if (idx >= 0) {
      list[idx] = tourney;
    } else {
      list.unshift(tourney);
    }
    saveTournamentsList(list);
  }

  // Helper to retrieve club teams database
  function getAvailableClubsList() {
    const myTeam = getMyTeamData();
    const myTeamName = myTeam.teamName || "Mumbai Yuva XI";
    const myTeamLogo = myTeam.logo || "🏏";
    const myTeamCount = (myTeam.players && myTeam.players.length) ? myTeam.players.length : 11;

    return [
      { id: "club_my_team", name: myTeamName, logo: myTeamLogo, playerCount: myTeamCount, captain: "R. Sharma", city: "Mumbai" },
      { id: "club_delhi", name: "Delhi Strikers", logo: "⚡", playerCount: 14, captain: "V. Kohli", city: "Delhi" },
      { id: "club_bangalore", name: "Bangalore Royals", logo: "👑", playerCount: 15, captain: "F. du Plessis", city: "Bengaluru" },
      { id: "club_chennai", name: "Chennai Super Kings", logo: "🦁", playerCount: 16, captain: "M.S. Dhoni", city: "Chennai" },
      { id: "club_kolkata", name: "Kolkata Knights", logo: "⚔️", playerCount: 14, captain: "S. Iyer", city: "Kolkata" },
      { id: "club_rajasthan", name: "Rajasthan Warriors", logo: "🛡️", playerCount: 13, captain: "S. Samson", city: "Jaipur" },
      { id: "club_punjab", name: "Punjab Kings", logo: "🔥", playerCount: 14, captain: "S. Dhawan", city: "Mohali" },
      { id: "club_gujarat", name: "Gujarat Titans", logo: "⚡", playerCount: 15, captain: "S. Gill", city: "Ahmedabad" },
      { id: "club_hyderabad", name: "Hyderabad Sun", logo: "🦅", playerCount: 14, captain: "P. Cummins", city: "Hyderabad" },
      { id: "club_pune", name: "Pune Super Warriors", logo: "🎯", playerCount: 13, captain: "K. Rahul", city: "Pune" }
    ];
  }

  // 2. SEED DEFAULT RICH TOURNAMENTS
  function seedDefaultTournaments() {
    const clubs = getAvailableClubsList();
    const t1Teams = clubs.slice(0, 6);
    const t2Teams = clubs.slice(0, 8);

    // League + Playoffs Tournament
    const tourney1 = {
      id: "tourney_ypl_2026",
      name: "Yuva Premier League 2026",
      logo: "🏆",
      format: "League + Playoffs",
      status: "ONGOING",
      startDate: "2026-03-10",
      endDate: "2026-04-15",
      overs: 20,
      grounds: [
        "Wankhede Stadium, Mumbai",
        "Chinnaswamy Stadium, Bengaluru",
        "Eden Gardens, Kolkata"
      ],
      rules: {
        ptsWin: 2,
        ptsTie: 1,
        maxOversBowler: 4,
        superOver: true
      },
      teams: t1Teams,
      groups: [],
      fixtures: [
        {
          id: "fx_1",
          stage: "League • Match 1",
          teamA: t1Teams[0].name,
          teamB: t1Teams[1].name,
          date: "2026-03-10",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "COMPLETED",
          scoreA: "184/5 (20.0)",
          scoreB: "162/9 (20.0)",
          winner: t1Teams[0].name,
          resultText: `${t1Teams[0].name} won by 22 runs`,
          pom: "R. Sharma (76 off 42)"
        },
        {
          id: "fx_2",
          stage: "League • Match 2",
          teamA: t1Teams[2].name,
          teamB: t1Teams[3].name,
          date: "2026-03-12",
          time: "19:30",
          ground: "Chinnaswamy Stadium, Bengaluru",
          status: "COMPLETED",
          scoreA: "205/4 (20.0)",
          scoreB: "198/7 (20.0)",
          winner: t1Teams[2].name,
          resultText: `${t1Teams[2].name} won by 7 runs`,
          pom: "V. Kohli (82 off 50)"
        },
        {
          id: "fx_3",
          stage: "League • Match 3",
          teamA: t1Teams[4].name,
          teamB: t1Teams[5].name,
          date: "2026-03-14",
          time: "19:30",
          ground: "Eden Gardens, Kolkata",
          status: "COMPLETED",
          scoreA: "172/8 (20.0)",
          scoreB: "175/4 (18.4)",
          winner: t1Teams[5].name,
          resultText: `${t1Teams[5].name} won by 6 wickets`,
          pom: "S. Samson (64* off 38)"
        },
        {
          id: "fx_4",
          stage: "League • Match 4",
          teamA: t1Teams[0].name,
          teamB: t1Teams[2].name,
          date: "2026-03-16",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "COMPLETED",
          scoreA: "195/6 (20.0)",
          scoreB: "188/8 (20.0)",
          winner: t1Teams[0].name,
          resultText: `${t1Teams[0].name} won by 7 runs`,
          pom: "S. Yadav (68 off 32)"
        },
        {
          id: "fx_5",
          stage: "League • Match 5",
          teamA: t1Teams[1].name,
          teamB: t1Teams[3].name,
          date: "2026-03-18",
          time: "19:30",
          ground: "Chinnaswamy Stadium, Bengaluru",
          status: "COMPLETED",
          scoreA: "168/7 (20.0)",
          scoreB: "171/3 (17.5)",
          winner: t1Teams[3].name,
          resultText: `${t1Teams[3].name} won by 7 wickets`,
          pom: "R. Gaikwad (72* off 48)"
        },
        {
          id: "fx_6",
          stage: "League • Match 6",
          teamA: t1Teams[0].name,
          teamB: t1Teams[3].name,
          date: "2026-03-22",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Scheduled",
          pom: ""
        },
        {
          id: "fx_7",
          stage: "League • Match 7",
          teamA: t1Teams[1].name,
          teamB: t1Teams[4].name,
          date: "2026-03-24",
          time: "19:30",
          ground: "Eden Gardens, Kolkata",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Scheduled",
          pom: ""
        },
        {
          id: "fx_8",
          stage: "League • Match 8",
          teamA: t1Teams[2].name,
          teamB: t1Teams[5].name,
          date: "2026-03-26",
          time: "19:30",
          ground: "Chinnaswamy Stadium, Bengaluru",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Scheduled",
          pom: ""
        },
        {
          id: "fx_q1",
          stage: "Qualifier 1 (Rank 1 vs Rank 2)",
          teamA: "Rank 1 TBD",
          teamB: "Rank 2 TBD",
          date: "2026-04-08",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Winner qualifies for Final",
          isPlayoff: true
        },
        {
          id: "fx_el",
          stage: "Eliminator (Rank 3 vs Rank 4)",
          teamA: "Rank 3 TBD",
          teamB: "Rank 4 TBD",
          date: "2026-04-10",
          time: "19:30",
          ground: "Eden Gardens, Kolkata",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Winner advances to Qualifier 2",
          isPlayoff: true
        },
        {
          id: "fx_q2",
          stage: "Qualifier 2 (Loser Q1 vs Winner Elim)",
          teamA: "Loser Q1 TBD",
          teamB: "Winner Elim TBD",
          date: "2026-04-12",
          time: "19:30",
          ground: "Chinnaswamy Stadium, Bengaluru",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Winner qualifies for Final",
          isPlayoff: true
        },
        {
          id: "fx_fn",
          stage: "Grand Final (Winner Q1 vs Winner Q2)",
          teamA: "Winner Q1 TBD",
          teamB: "Winner Q2 TBD",
          date: "2026-04-15",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Championship Match",
          isPlayoff: true
        }
      ],
      stats: {
        totalRuns: 1645,
        totalWickets: 53,
        totalSixes: 68,
        totalFours: 142,
        topBatsmen: [
          { name: "R. Sharma", team: t1Teams[0].name, runs: 184, matches: 3, avg: 61.3, sr: 168.8, hs: "76", fifties: 2, sixes: 11 },
          { name: "V. Kohli", team: t1Teams[1].name, runs: 162, matches: 3, avg: 54.0, sr: 151.4, hs: "82", fifties: 1, sixes: 7 },
          { name: "S. Samson", team: t1Teams[5].name, runs: 145, matches: 2, avg: 72.5, sr: 162.9, hs: "64*", fifties: 1, sixes: 9 },
          { name: "S. Yadav", team: t1Teams[0].name, runs: 138, matches: 3, avg: 46.0, sr: 184.0, hs: "68", fifties: 1, sixes: 10 },
          { name: "R. Gaikwad", team: t1Teams[3].name, runs: 128, matches: 2, avg: 64.0, sr: 143.8, hs: "72*", fifties: 1, sixes: 5 }
        ],
        topBowlers: [
          { name: "J. Bumrah", team: t1Teams[0].name, wickets: 8, matches: 3, econ: 6.25, best: "4/18", dots: 36, overs: 12 },
          { name: "M. Siraj", team: t1Teams[2].name, wickets: 6, matches: 3, econ: 7.50, best: "3/24", dots: 28, overs: 12 },
          { name: "R. Jadeja", team: t1Teams[3].name, wickets: 5, matches: 2, econ: 6.80, best: "3/19", dots: 22, overs: 8 },
          { name: "K. Yadav", team: t1Teams[1].name, wickets: 5, matches: 3, econ: 7.20, best: "2/22", dots: 24, overs: 11 },
          { name: "Y. Chahal", team: t1Teams[5].name, wickets: 4, matches: 2, econ: 7.85, best: "3/31", dots: 18, overs: 8 }
        ]
      },
      winner: null
    };

    // Group Stage Tournament
    const groupA = [t2Teams[0], t2Teams[1], t2Teams[2], t2Teams[3]];
    const groupB = [t2Teams[4], t2Teams[5], t2Teams[6], t2Teams[7]];

    const tourney2 = {
      id: "tourney_champions_2026",
      name: "Inter-City Champions Trophy 2026",
      logo: "🥇",
      format: "Group Stage",
      status: "ONGOING",
      startDate: "2026-02-15",
      endDate: "2026-03-05",
      overs: 20,
      grounds: [
        "Wankhede Stadium, Mumbai",
        "Chinnaswamy Stadium, Bengaluru"
      ],
      rules: {
        ptsWin: 2,
        ptsTie: 1,
        maxOversBowler: 4,
        superOver: true
      },
      teams: t2Teams,
      groups: [
        { id: "A", name: "Group A", teams: groupA },
        { id: "B", name: "Group B", teams: groupB }
      ],
      fixtures: [
        {
          id: "fx_grp_1",
          stage: "Group A • Match 1",
          group: "A",
          teamA: groupA[0].name,
          teamB: groupA[1].name,
          date: "2026-02-15",
          time: "14:00",
          ground: "Wankhede Stadium, Mumbai",
          status: "COMPLETED",
          scoreA: "178/6 (20.0)",
          scoreB: "174/8 (20.0)",
          winner: groupA[0].name,
          resultText: `${groupA[0].name} won by 4 runs`,
          pom: "R. Sharma"
        },
        {
          id: "fx_grp_2",
          stage: "Group A • Match 2",
          group: "A",
          teamA: groupA[2].name,
          teamB: groupA[3].name,
          date: "2026-02-16",
          time: "19:30",
          ground: "Chinnaswamy Stadium, Bengaluru",
          status: "COMPLETED",
          scoreA: "189/4 (20.0)",
          scoreB: "165/9 (20.0)",
          winner: groupA[2].name,
          resultText: `${groupA[2].name} won by 24 runs`,
          pom: "F. du Plessis"
        },
        {
          id: "fx_grp_3",
          stage: "Group B • Match 1",
          group: "B",
          teamA: groupB[0].name,
          teamB: groupB[1].name,
          date: "2026-02-17",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "COMPLETED",
          scoreA: "192/5 (20.0)",
          scoreB: "180/7 (20.0)",
          winner: groupB[0].name,
          resultText: `${groupB[0].name} won by 12 runs`,
          pom: "S. Iyer"
        },
        {
          id: "fx_grp_4",
          stage: "Group B • Match 2",
          group: "B",
          teamA: groupB[2].name,
          teamB: groupB[3].name,
          date: "2026-02-18",
          time: "14:00",
          ground: "Chinnaswamy Stadium, Bengaluru",
          status: "COMPLETED",
          scoreA: "160/9 (20.0)",
          scoreB: "164/3 (17.2)",
          winner: groupB[3].name,
          resultText: `${groupB[3].name} won by 7 wickets`,
          pom: "S. Gill"
        },
        {
          id: "fx_grp_sf1",
          stage: "Semi-Final 1 (Group A #1 vs Group B #2)",
          teamA: "Group A Winner TBD",
          teamB: "Group B Runner TBD",
          date: "2026-03-02",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Semi-Final Match",
          isPlayoff: true
        },
        {
          id: "fx_grp_sf2",
          stage: "Semi-Final 2 (Group B #1 vs Group A #2)",
          teamA: "Group B Winner TBD",
          teamB: "Group A Runner TBD",
          date: "2026-03-03",
          time: "19:30",
          ground: "Chinnaswamy Stadium, Bengaluru",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Semi-Final Match",
          isPlayoff: true
        },
        {
          id: "fx_grp_fn",
          stage: "Grand Final (Winner SF1 vs Winner SF2)",
          teamA: "Winner SF1 TBD",
          teamB: "Winner SF2 TBD",
          date: "2026-03-05",
          time: "19:30",
          ground: "Wankhede Stadium, Mumbai",
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Championship Final",
          isPlayoff: true
        }
      ],
      stats: {
        totalRuns: 1392,
        totalWickets: 45,
        totalSixes: 49,
        totalFours: 118,
        topBatsmen: [
          { name: "R. Sharma", team: groupA[0].name, runs: 124, matches: 2, avg: 62.0, sr: 155.0, hs: "78", fifties: 1, sixes: 8 },
          { name: "S. Gill", team: groupB[3].name, runs: 118, matches: 2, avg: 59.0, sr: 147.5, hs: "68*", fifties: 1, sixes: 5 },
          { name: "F. du Plessis", team: groupA[2].name, runs: 110, matches: 2, avg: 55.0, sr: 142.8, hs: "64", fifties: 1, sixes: 6 }
        ],
        topBowlers: [
          { name: "J. Bumrah", team: groupA[0].name, wickets: 6, matches: 2, econ: 5.80, best: "3/16", dots: 26, overs: 8 },
          { name: "M. Shami", team: groupB[3].name, wickets: 5, matches: 2, econ: 6.90, best: "3/22", dots: 20, overs: 8 }
        ]
      },
      winner: null
    };

    // Knockout Cup
    const tourney3 = {
      id: "tourney_knockout_2026",
      name: "Yuva Knockout Challenge 2026",
      logo: "💥",
      format: "Knockout",
      status: "UPCOMING",
      startDate: "2026-05-01",
      endDate: "2026-05-10",
      overs: 20,
      grounds: ["Wankhede Stadium, Mumbai"],
      rules: { ptsWin: 2, ptsTie: 1, maxOversBowler: 4, superOver: true },
      teams: clubs.slice(0, 8),
      groups: [],
      fixtures: [
        { id: "ko_qf1", stage: "Quarter-Final 1", teamA: clubs[0].name, teamB: clubs[1].name, date: "2026-05-01", time: "19:30", ground: "Wankhede Stadium, Mumbai", status: "UPCOMING", scoreA: "-", scoreB: "-", winner: null, resultText: "Knockout QF 1" },
        { id: "ko_qf2", stage: "Quarter-Final 2", teamA: clubs[2].name, teamB: clubs[3].name, date: "2026-05-02", time: "19:30", ground: "Wankhede Stadium, Mumbai", status: "UPCOMING", scoreA: "-", scoreB: "-", winner: null, resultText: "Knockout QF 2" },
        { id: "ko_qf3", stage: "Quarter-Final 3", teamA: clubs[4].name, teamB: clubs[5].name, date: "2026-05-03", time: "19:30", ground: "Wankhede Stadium, Mumbai", status: "UPCOMING", scoreA: "-", scoreB: "-", winner: null, resultText: "Knockout QF 3" },
        { id: "ko_qf4", stage: "Quarter-Final 4", teamA: clubs[6].name, teamB: clubs[7].name, date: "2026-05-04", time: "19:30", ground: "Wankhede Stadium, Mumbai", status: "UPCOMING", scoreA: "-", scoreB: "-", winner: null, resultText: "Knockout QF 4" },
        { id: "ko_sf1", stage: "Semi-Final 1", teamA: "Winner QF 1", teamB: "Winner QF 2", date: "2026-05-07", time: "19:30", ground: "Wankhede Stadium, Mumbai", status: "UPCOMING", scoreA: "-", scoreB: "-", winner: null, resultText: "Knockout SF 1", isPlayoff: true },
        { id: "ko_sf2", stage: "Semi-Final 2", teamA: "Winner QF 3", teamB: "Winner QF 4", date: "2026-05-08", time: "19:30", ground: "Wankhede Stadium, Mumbai", status: "UPCOMING", scoreA: "-", scoreB: "-", winner: null, resultText: "Knockout SF 2", isPlayoff: true },
        { id: "ko_fn", stage: "Grand Final", teamA: "Winner SF 1", teamB: "Winner SF 2", date: "2026-05-10", time: "19:30", ground: "Wankhede Stadium, Mumbai", status: "UPCOMING", scoreA: "-", scoreB: "-", winner: null, resultText: "Championship Final", isPlayoff: true }
      ],
      stats: { totalRuns: 0, totalWickets: 0, totalSixes: 0, totalFours: 0, topBatsmen: [], topBowlers: [] },
      winner: null
    };

    return [tourney1, tourney2, tourney3];
  }

  // 3. COMPUTATION ENGINE: POINTS TABLE & NET RUN RATE (NRR)
  function parseCricketScoreForNRR(scoreStr, maxAllottedOvers = 20) {
    if (!scoreStr || scoreStr === "-" || typeof scoreStr !== "string") {
      return { runs: 0, oversDecimal: 0, wickets: 0, isAllOut: false, hasData: false };
    }

    let runs = 0;
    let wickets = 0;
    let overs = maxAllottedOvers;
    let isAllOut = false;

    // Extract runs and wickets (e.g. "184/5 (20.0)", "165/10 (18.4 ov)", "150 (18.0)")
    const slashParts = scoreStr.split("/");
    if (slashParts.length > 1) {
      runs = parseInt(slashParts[0]) || 0;
      const afterSlash = slashParts[1].trim();
      wickets = parseInt(afterSlash) || 0;
      if (wickets >= 10) isAllOut = true;
    } else {
      runs = parseInt(scoreStr) || 0;
    }

    // Extract overs from parenthesis if present
    if (scoreStr.includes("(") && scoreStr.includes(")")) {
      const insideParen = scoreStr.substring(scoreStr.indexOf("(") + 1, scoreStr.indexOf(")"));
      const matchOv = insideParen.match(/(\d+(\.\d+)?)/);
      if (matchOv) {
        const rawOv = matchOv[0];
        if (rawOv.includes(".")) {
          const [wOv, bPart] = rawOv.split(".");
          const balls = parseInt(bPart) || 0;
          overs = (parseInt(wOv) || 0) + (balls / 6);
        } else {
          overs = parseFloat(rawOv) || maxAllottedOvers;
        }
      }
    }

    // Standard ICC rule: If a team is bowled out, their overs faced counts as full quota of overs allocated
    if (isAllOut && overs < maxAllottedOvers) {
      overs = maxAllottedOvers;
    }

    return { runs, oversDecimal: overs > 0 ? overs : maxAllottedOvers, wickets, isAllOut, hasData: true };
  }

  function computePointsTable(tourney, teamList) {
    const teams = teamList || tourney.teams || [];
    const maxOvers = tourney.overs || 20;

    // Configurable points system with default standards: Win=2, Tie=1, NR=1, Loss=0
    const ptsWin = (tourney.rules && typeof tourney.rules.ptsWin === "number") ? tourney.rules.ptsWin : 2;
    const ptsTie = (tourney.rules && typeof tourney.rules.ptsTie === "number") ? tourney.rules.ptsTie : 1;
    const ptsNR = (tourney.rules && typeof tourney.rules.ptsNR === "number") ? tourney.rules.ptsNR : 1;
    const ptsLoss = (tourney.rules && typeof tourney.rules.ptsLoss === "number") ? tourney.rules.ptsLoss : 0;

    // Initialize standings table map for every team in tournament
    const table = teams.map(t => {
      const teamName = typeof t === "string" ? t : (t.name || "Team");
      const teamLogo = (typeof t === "object" && t.logo) ? t.logo : "🏏";
      return {
        team: teamName,
        logo: teamLogo,
        p: 0,
        w: 0,
        l: 0,
        t: 0,
        nr: 0,
        pts: 0,
        runsScored: 0,
        oversFaced: 0,
        runsConceded: 0,
        oversBowled: 0,
        nrr: 0.000,
        form: []
      };
    });

    // Parse all non-playoff completed matches
    const completedMatches = (tourney.fixtures || []).filter(f => f.status === "COMPLETED" && !f.isPlayoff);

    completedMatches.forEach(f => {
      const rowA = table.find(r => r.team === f.teamA);
      const rowB = table.find(r => r.team === f.teamB);
      if (!rowA && !rowB) return;

      const sA = parseCricketScoreForNRR(f.scoreA, maxOvers);
      const sB = parseCricketScoreForNRR(f.scoreB, maxOvers);

      const resLower = (f.resultText || "").toLowerCase();
      const isNoResult = f.status === "NO_RESULT" || resLower.includes("no result") || resLower.includes("abandoned") || resLower.includes("washout");
      const isTied = f.winner === "Tied" || resLower.includes("match tie") || resLower.includes("tied");
      const isWinA = f.winner === f.teamA || (resLower.includes(f.teamA.toLowerCase()) && resLower.includes("won"));
      const isWinB = f.winner === f.teamB || (resLower.includes(f.teamB.toLowerCase()) && resLower.includes("won"));

      if (rowA) {
        rowA.p += 1;
        if (sA.hasData && sB.hasData) {
          rowA.runsScored += sA.runs;
          rowA.oversFaced += sA.oversDecimal;
          rowA.runsConceded += sB.runs;
          rowA.oversBowled += sB.oversDecimal;
        }

        if (isNoResult) {
          rowA.nr += 1;
          rowA.pts += ptsNR;
          rowA.form.push("NR");
        } else if (isTied) {
          rowA.t += 1;
          rowA.pts += ptsTie;
          rowA.form.push("T");
        } else if (isWinA) {
          rowA.w += 1;
          rowA.pts += ptsWin;
          rowA.form.push("W");
        } else if (isWinB) {
          rowA.l += 1;
          rowA.pts += ptsLoss;
          rowA.form.push("L");
        } else {
          rowA.t += 1;
          rowA.pts += ptsTie;
          rowA.form.push("T");
        }
      }

      if (rowB) {
        rowB.p += 1;
        if (sA.hasData && sB.hasData) {
          rowB.runsScored += sB.runs;
          rowB.oversFaced += sB.oversDecimal;
          rowB.runsConceded += sA.runs;
          rowB.oversBowled += sA.oversDecimal;
        }

        if (isNoResult) {
          rowB.nr += 1;
          rowB.pts += ptsNR;
          rowB.form.push("NR");
        } else if (isTied) {
          rowB.t += 1;
          rowB.pts += ptsTie;
          rowB.form.push("T");
        } else if (isWinB) {
          rowB.w += 1;
          rowB.pts += ptsWin;
          rowB.form.push("W");
        } else if (isWinA) {
          rowB.l += 1;
          rowB.pts += ptsLoss;
          rowB.form.push("L");
        } else {
          rowB.t += 1;
          rowB.pts += ptsTie;
          rowB.form.push("T");
        }
      }
    });

    // Compute Net Run Rate (NRR) = (Runs Scored / Overs Faced) - (Runs Conceded / Overs Bowled)
    table.forEach(r => {
      if (r.oversFaced > 0 && r.oversBowled > 0) {
        const forRate = r.runsScored / r.oversFaced;
        const againstRate = r.runsConceded / r.oversBowled;
        r.nrr = parseFloat((forRate - againstRate).toFixed(3));
      } else if (r.oversFaced > 0) {
        r.nrr = parseFloat((r.runsScored / r.oversFaced).toFixed(3));
      } else {
        r.nrr = 0.000;
      }
    });

    // Sort table by: 1. Points DESC, 2. NRR DESC, 3. Won DESC, 4. Runs Scored DESC, 5. Alphabetical
    table.sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (Math.abs(b.nrr - a.nrr) > 0.0001) return b.nrr - a.nrr;
      if (b.w !== a.w) return b.w - a.w;
      if (b.runsScored !== a.runsScored) return b.runsScored - a.runsScored;
      return a.team.localeCompare(b.team);
    });

    return table;
  }

  // 4. GENERATE FIXTURES ON TOURNAMENT CREATION
  function generateTournamentFixtures(format, teams, grounds, overs, startDateStr) {
    const fixtures = [];
    const teamNames = teams.map(t => typeof t === "string" ? t : t.name);
    const venues = (grounds && grounds.length > 0) ? grounds : ["Yuva Cricket Ground"];
    let currDate = new Date(startDateStr || Date.now());
    let matchCounter = 1;

    const addDays = (d, days) => {
      const copy = new Date(d);
      copy.setDate(copy.getDate() + days);
      return copy;
    };

    const formatDateStr = (d) => {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    };

    if (format === "League" || format === "League + Playoffs") {
      // Round robin pairing
      for (let i = 0; i < teamNames.length; i++) {
        for (let j = i + 1; j < teamNames.length; j++) {
          fixtures.push({
            id: `fx_gen_${matchCounter}`,
            stage: `League • Match ${matchCounter}`,
            teamA: teamNames[i],
            teamB: teamNames[j],
            date: formatDateStr(currDate),
            time: matchCounter % 2 === 1 ? "19:30" : "15:30",
            ground: venues[(matchCounter - 1) % venues.length],
            status: "UPCOMING",
            scoreA: "-",
            scoreB: "-",
            winner: null,
            resultText: "Scheduled",
            isPlayoff: false
          });
          currDate = addDays(currDate, 2);
          matchCounter++;
        }
      }

      if (format === "League + Playoffs") {
        currDate = addDays(currDate, 3);
        fixtures.push({
          id: `fx_gen_q1`,
          stage: "Qualifier 1 (Rank 1 vs Rank 2)",
          teamA: "Rank 1 TBD",
          teamB: "Rank 2 TBD",
          date: formatDateStr(currDate),
          time: "19:30",
          ground: venues[0],
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Winner qualifies for Final",
          isPlayoff: true
        });

        currDate = addDays(currDate, 2);
        fixtures.push({
          id: `fx_gen_el`,
          stage: "Eliminator (Rank 3 vs Rank 4)",
          teamA: "Rank 3 TBD",
          teamB: "Rank 4 TBD",
          date: formatDateStr(currDate),
          time: "19:30",
          ground: venues[venues.length > 1 ? 1 : 0],
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Winner advances to Qualifier 2",
          isPlayoff: true
        });

        currDate = addDays(currDate, 2);
        fixtures.push({
          id: `fx_gen_q2`,
          stage: "Qualifier 2 (Loser Q1 vs Winner Elim)",
          teamA: "Loser Q1 TBD",
          teamB: "Winner Elim TBD",
          date: formatDateStr(currDate),
          time: "19:30",
          ground: venues[0],
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Winner qualifies for Final",
          isPlayoff: true
        });

        currDate = addDays(currDate, 3);
        fixtures.push({
          id: `fx_gen_fn`,
          stage: "Grand Final (Winner Q1 vs Winner Q2)",
          teamA: "Winner Q1 TBD",
          teamB: "Winner Q2 TBD",
          date: formatDateStr(currDate),
          time: "19:30",
          ground: venues[0],
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: "Championship Final",
          isPlayoff: true
        });
      }
    } else if (format === "Group Stage") {
      // Split into 2 groups
      const mid = Math.ceil(teamNames.length / 2);
      const grpA = teamNames.slice(0, mid);
      const grpB = teamNames.slice(mid);

      // Group A matches
      grpA.forEach((tA, idx) => {
        for (let j = idx + 1; j < grpA.length; j++) {
          fixtures.push({
            id: `fx_gen_ga_${matchCounter}`,
            stage: `Group A • Match ${matchCounter}`,
            group: "A",
            teamA: tA,
            teamB: grpA[j],
            date: formatDateStr(currDate),
            time: matchCounter % 2 === 1 ? "19:30" : "15:30",
            ground: venues[(matchCounter - 1) % venues.length],
            status: "UPCOMING",
            scoreA: "-",
            scoreB: "-",
            winner: null,
            resultText: "Scheduled",
            isPlayoff: false
          });
          currDate = addDays(currDate, 1);
          matchCounter++;
        }
      });

      // Group B matches
      grpB.forEach((tB, idx) => {
        for (let j = idx + 1; j < grpB.length; j++) {
          fixtures.push({
            id: `fx_gen_gb_${matchCounter}`,
            stage: `Group B • Match ${matchCounter}`,
            group: "B",
            teamA: tB,
            teamB: grpB[j],
            date: formatDateStr(currDate),
            time: matchCounter % 2 === 1 ? "19:30" : "15:30",
            ground: venues[(matchCounter - 1) % venues.length],
            status: "UPCOMING",
            scoreA: "-",
            scoreB: "-",
            winner: null,
            resultText: "Scheduled",
            isPlayoff: false
          });
          currDate = addDays(currDate, 1);
          matchCounter++;
        }
      });

      // Semi-Finals & Final
      currDate = addDays(currDate, 2);
      fixtures.push({
        id: `fx_gen_sf1`,
        stage: "Semi-Final 1 (Group A #1 vs Group B #2)",
        teamA: "Group A #1",
        teamB: "Group B #2",
        date: formatDateStr(currDate),
        time: "19:30",
        ground: venues[0],
        status: "UPCOMING",
        scoreA: "-",
        scoreB: "-",
        winner: null,
        resultText: "Semi-Final Match",
        isPlayoff: true
      });

      currDate = addDays(currDate, 1);
      fixtures.push({
        id: `fx_gen_sf2`,
        stage: "Semi-Final 2 (Group B #1 vs Group A #2)",
        teamA: "Group B #1",
        teamB: "Group A #2",
        date: formatDateStr(currDate),
        time: "19:30",
        ground: venues[venues.length > 1 ? 1 : 0],
        status: "UPCOMING",
        scoreA: "-",
        scoreB: "-",
        winner: null,
        resultText: "Semi-Final Match",
        isPlayoff: true
      });

      currDate = addDays(currDate, 3);
      fixtures.push({
        id: `fx_gen_fn`,
        stage: "Grand Final (Winner SF1 vs Winner SF2)",
        teamA: "Winner SF1",
        teamB: "Winner SF2",
        date: formatDateStr(currDate),
        time: "19:30",
        ground: venues[0],
        status: "UPCOMING",
        scoreA: "-",
        scoreB: "-",
        winner: null,
        resultText: "Championship Final",
        isPlayoff: true
      });
    } else if (format === "Knockout") {
      // Quarter-Finals or First Round
      for (let i = 0; i < teamNames.length; i += 2) {
        const t1 = teamNames[i];
        const t2 = teamNames[i + 1] || "Bye / Seed";
        fixtures.push({
          id: `fx_ko_qf_${matchCounter}`,
          stage: `Quarter-Final ${matchCounter}`,
          teamA: t1,
          teamB: t2,
          date: formatDateStr(currDate),
          time: "19:30",
          ground: venues[(matchCounter - 1) % venues.length],
          status: "UPCOMING",
          scoreA: "-",
          scoreB: "-",
          winner: null,
          resultText: `Knockout QF ${matchCounter}`,
          isPlayoff: true
        });
        currDate = addDays(currDate, 1);
        matchCounter++;
      }

      currDate = addDays(currDate, 2);
      fixtures.push({
        id: `fx_ko_sf1`,
        stage: "Semi-Final 1",
        teamA: "Winner QF 1",
        teamB: "Winner QF 2",
        date: formatDateStr(currDate),
        time: "19:30",
        ground: venues[0],
        status: "UPCOMING",
        scoreA: "-",
        scoreB: "-",
        winner: null,
        resultText: "Knockout Semi-Final",
        isPlayoff: true
      });

      currDate = addDays(currDate, 1);
      fixtures.push({
        id: `fx_ko_sf2`,
        stage: "Semi-Final 2",
        teamA: "Winner QF 3",
        teamB: "Winner QF 4",
        date: formatDateStr(currDate),
        time: "19:30",
        ground: venues[0],
        status: "UPCOMING",
        scoreA: "-",
        scoreB: "-",
        winner: null,
        resultText: "Knockout Semi-Final",
        isPlayoff: true
      });

      currDate = addDays(currDate, 3);
      fixtures.push({
        id: `fx_ko_fn`,
        stage: "Grand Final",
        teamA: "Winner SF 1",
        teamB: "Winner SF 2",
        date: formatDateStr(currDate),
        time: "19:30",
        ground: venues[0],
        status: "UPCOMING",
        scoreA: "-",
        scoreB: "-",
        winner: null,
        resultText: "Championship Final",
        isPlayoff: true
      });
    }

    return fixtures;
  }

  // 4.5 REAL-TIME MATCH TOURNAMENT SYNCHRONIZER
  function syncMatchToTournament(match) {
    if (!match) return;
    try {
      const tourneyList = getTournamentsList();
      let modified = false;

      tourneyList.forEach(t => {
        // Check if match belongs to tournament either by tournament name, tourneyId, or matching fixture
        const isMatchingTourney = (match.tourneyId && match.tourneyId === t.id) ||
                                  (match.tournament && t.name && match.tournament.toLowerCase().includes(t.name.toLowerCase())) ||
                                  (t.name && match.tournament && t.name.toLowerCase().includes(match.tournament.toLowerCase()));

        if (!isMatchingTourney) return;

        let fix = null;
        if (match.fixtureId) {
          fix = (t.fixtures || []).find(f => f.id === match.fixtureId);
        }
        if (!fix) {
          // Find fixture by matching team names and status
          fix = (t.fixtures || []).find(f => {
            const matchA = f.teamA === match.teamA?.name && f.teamB === match.teamB?.name;
            const matchB = f.teamA === match.teamB?.name && f.teamB === match.teamA?.name;
            return (matchA || matchB) && f.status !== "COMPLETED";
          });
        }

        if (fix) {
          fix.status = "COMPLETED";
          const inn1 = match.innings1;
          const inn2 = match.innings2;
          
          if (inn1 && inn2) {
            const team1Runs = inn1.totalRuns || 0;
            const team1Wkts = inn1.wickets || 0;
            const team1Ovs = `${inn1.overs || 0}.${inn1.balls || 0}`;
            const team2Runs = inn2.totalRuns || 0;
            const team2Wkts = inn2.wickets || 0;
            const team2Ovs = `${inn2.overs || 0}.${inn2.balls || 0}`;

            if (fix.teamA === inn1.battingTeam) {
              fix.scoreA = `${team1Runs}/${team1Wkts} (${team1Ovs} ov)`;
              fix.scoreB = `${team2Runs}/${team2Wkts} (${team2Ovs} ov)`;
            } else {
              fix.scoreB = `${team1Runs}/${team1Wkts} (${team1Ovs} ov)`;
              fix.scoreA = `${team2Runs}/${team2Wkts} (${team2Ovs} ov)`;
            }
          }

          fix.resultText = match.result || "Match Completed";
          if (match.result && match.result.includes(" won by ")) {
            fix.winner = match.result.split(" won by ")[0].trim();
          } else if (match.winner) {
            fix.winner = match.winner;
          }

          if (match.playerOfTheMatch) {
            fix.pom = match.playerOfTheMatch;
          }

          // Aggregate stats
          if (!t.stats) {
            t.stats = { totalRuns: 0, totalWickets: 0, totalSixes: 0, totalFours: 0, topBatsmen: [], topBowlers: [] };
          }
          if (inn1) {
            t.stats.totalRuns += (inn1.totalRuns || 0);
            t.stats.totalWickets += (inn1.wickets || 0);
          }
          if (inn2) {
            t.stats.totalRuns += (inn2.totalRuns || 0);
            t.stats.totalWickets += (inn2.wickets || 0);
          }

          // Update tournament status if all fixtures complete
          const allFixturesDone = (t.fixtures || []).every(f => f.status === "COMPLETED");
          if (allFixturesDone) {
            t.status = "COMPLETED";
            // If the final was completed, award tournament winner
            const finalFix = (t.fixtures || []).find(f => f.stage && f.stage.toLowerCase().includes("final") && !f.stage.toLowerCase().includes("semi"));
            if (finalFix && finalFix.winner) {
              t.winner = finalFix.winner;
            }
          } else {
            t.status = "ONGOING";
          }

          modified = true;
        }
      });

      if (modified) {
        saveTournamentsList(tourneyList);
        if (activeTournamentId) {
          openTournamentDetails(activeTournamentId);
        }
      }
    } catch (err) {
      console.error("Error in syncMatchToTournament:", err);
    }
  }

  // 5. RENDER TOURNAMENT LIST SCREEN
  function openTournamentScreen() {
    renderTournamentsList();
    showScreen("screen11");

    // Ensure list view is visible, detail view hidden
    const listView = document.getElementById("tournamentsListView");
    const detailView = document.getElementById("tournamentDetailView");
    if (listView) listView.style.display = "flex";
    if (detailView) detailView.style.display = "none";
  }

  function renderTournamentsList() {
    const list = getTournamentsList();

    // 1. Summary Strip Metrics
    const totalCount = list.length;
    const ongoingCount = list.filter(t => t.status === "ONGOING").length;
    const upcomingCount = list.filter(t => t.status === "UPCOMING").length;
    const completedCount = list.filter(t => t.status === "COMPLETED").length;
    const totalMatches = list.reduce((acc, t) => acc + (t.fixtures ? t.fixtures.length : 0), 0);
    const teamsCount = list.reduce((acc, t) => acc + (t.teams ? t.teams.length : 0), 0);

    // Sync all metric elements across both ID schemes
    const elActive = document.getElementById("tourneyCountActive") || document.getElementById("tSummaryOngoingCount");
    const elTotal = document.getElementById("tourneyCountTotal") || document.getElementById("tSummaryTeamsCount");
    const elMatches = document.getElementById("tourneyMatchesTotal") || document.getElementById("tSummaryCompletedCount");

    if (elActive) elActive.textContent = ongoingCount;
    if (elTotal) elTotal.textContent = totalCount;
    if (elMatches) elMatches.textContent = totalMatches;

    // Filter Badges
    const cAll = document.getElementById("tCountAll");
    const cOngoing = document.getElementById("tCountOngoing");
    const cUpcoming = document.getElementById("tCountUpcoming");
    const cCompleted = document.getElementById("tCountCompleted");
    if (cAll) cAll.textContent = totalCount;
    if (cOngoing) cOngoing.textContent = ongoingCount;
    if (cUpcoming) cUpcoming.textContent = upcomingCount;
    if (cCompleted) cCompleted.textContent = completedCount;

    // 2. Filter & Search
    let filtered = list.filter(t => {
      // Status filter
      if (activeTourneyFilterStatus !== "all" && t.status !== activeTourneyFilterStatus) {
        return false;
      }
      // Format filter
      if (activeTourneyFilterFormat !== "all" && t.format !== activeTourneyFilterFormat) {
        return false;
      }
      // Search query
      if (activeTourneySearchQuery.trim().length > 0) {
        const q = activeTourneySearchQuery.toLowerCase();
        const inName = t.name.toLowerCase().includes(q);
        const inFormat = (t.format || "").toLowerCase().includes(q);
        const inGround = (t.grounds || []).some(g => g.toLowerCase().includes(q));
        if (!inName && !inFormat && !inGround) return false;
      }
      return true;
    });

    const container = document.getElementById("tournamentsListContainer");
    const emptyState = document.getElementById("tourneyListEmptyState") || document.getElementById("tournamentsEmptyState");
    if (!container) return;

    if (filtered.length === 0) {
      container.innerHTML = "";
      if (emptyState) emptyState.style.display = "flex";
      return;
    }

    if (emptyState) emptyState.style.display = "none";

    container.innerHTML = filtered.map(t => {
      const tMatches = (t.fixtures || []).length;
      const doneMatches = (t.fixtures || []).filter(f => f.status === "COMPLETED").length;
      const pct = tMatches > 0 ? Math.round((doneMatches / tMatches) * 100) : 0;
      const tTeamCount = (t.teams || []).length;

      const teamsAvatars = (t.teams || []).slice(0, 4).map(tm => {
        const logo = tm.logo || "🏏";
        return `<span class="t-card-team-avatar" title="${tm.name}">${logo}</span>`;
      }).join("");

      const extraTeams = tTeamCount > 4 ? `<span class="t-card-team-avatar">+${tTeamCount - 4}</span>` : "";

      return `
        <div class="tournament-card" data-tourney-id="${t.id}">
          <div class="t-card-top-row">
            <div class="t-card-logo-title">
              <div class="t-card-logo-badge">${t.logo || "🏆"}</div>
              <div class="t-card-info">
                <h3 class="t-card-name">${t.name}</h3>
                <div class="t-card-tags">
                  <span class="tourney-format-pill">${t.format}</span>
                  <span class="tourney-status-pill status-${t.status}">${t.status}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="t-card-details-grid">
            <div class="t-card-stat-item">
              <span class="t-card-stat-lbl"><i class="fa-solid fa-shield-halved"></i> Teams</span>
              <span class="t-card-stat-val">${tTeamCount} Clubs</span>
            </div>
            <div class="t-card-stat-item">
              <span class="t-card-stat-lbl"><i class="fa-solid fa-stopwatch"></i> Overs</span>
              <span class="t-card-stat-val">${t.overs || 20} Ov</span>
            </div>
            <div class="t-card-stat-item">
              <span class="t-card-stat-lbl"><i class="fa-solid fa-calendar-days"></i> Dates</span>
              <span class="t-card-stat-val">${t.startDate ? t.startDate.slice(5) : "2026"}</span>
            </div>
          </div>

          <div class="t-card-progress-bar-wrap">
            <div class="t-card-progress-labels">
              <span>Tournament Progress</span>
              <span>${doneMatches}/${tMatches} Matches (${pct}%)</span>
            </div>
            <div class="t-card-progress-track">
              <div class="t-card-progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>

          <div class="t-card-footer-row">
            <div class="t-card-teams-preview">
              ${teamsAvatars}
              ${extraTeams}
            </div>
            <button type="button" class="t-card-action-btn btn-view-tourney" data-tourney-id="${t.id}">
              VIEW DETAILS <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  // 6. RENDER TOURNAMENT DETAILS VIEW (7 TABS)
  function openTournamentDetails(tourneyId) {
    const tourney = getTournamentById(tourneyId);
    if (!tourney) return;

    activeTournamentId = tourneyId;

    const listView = document.getElementById("tournamentsListView");
    const detailView = document.getElementById("tournamentDetailView");
    if (listView) listView.style.display = "none";
    if (detailView) detailView.style.display = "flex";

    // Set Header Title
    const hName = document.getElementById("tDetailHeaderName");
    if (hName) hName.textContent = tourney.name;

    // Render Hero Card
    const logoEl = document.getElementById("tHeroLogo");
    const nameEl = document.getElementById("tHeroName");
    const formatEl = document.getElementById("tHeroFormat") || document.getElementById("tHeroFormatPill");
    const statusEl = document.getElementById("tHeroStatus") || document.getElementById("tHeroStatusPill");
    const datesEl = document.getElementById("tHeroDates");
    const oversEl = document.getElementById("tHeroOvers");
    const groundsEl = document.getElementById("tHeroVenues") || document.getElementById("tHeroGrounds");
    const winnerBanner = document.getElementById("tHeroWinnerBanner") || document.getElementById("tWinnerBanner");
    const winnerTeamName = document.getElementById("tHeroWinnerName") || document.getElementById("tWinnerTeamName");
    const tabTeamsCount = document.getElementById("tTabTeamsCount");

    if (logoEl) logoEl.textContent = tourney.logo || "🏆";
    if (nameEl) nameEl.textContent = tourney.name;
    if (formatEl) formatEl.textContent = tourney.format;
    if (statusEl) {
      statusEl.textContent = tourney.status;
      statusEl.className = `tourney-status-pill status-${tourney.status}`;
    }
    if (datesEl) datesEl.textContent = `${tourney.startDate || "2026-03-01"} to ${tourney.endDate || "2026-04-01"}`;
    if (oversEl) oversEl.textContent = `${tourney.overs || 20} Overs Match`;
    if (groundsEl) {
      const gCount = (tourney.grounds || []).length;
      groundsEl.textContent = gCount > 1 ? `${tourney.grounds[0]} (+${gCount - 1} more)` : (tourney.grounds[0] || "Yuva Stadium");
    }

    if (tabTeamsCount) {
      tabTeamsCount.textContent = (tourney.teams || []).length;
    }

    if (tourney.winner && winnerBanner && winnerTeamName) {
      winnerBanner.style.display = "flex";
      winnerTeamName.textContent = tourney.winner;
    } else if (winnerBanner) {
      winnerBanner.style.display = "none";
    }

    // Progress Bar
    const totalMatches = (tourney.fixtures || []).length;
    const doneMatches = (tourney.fixtures || []).filter(f => f.status === "COMPLETED").length;
    const pct = totalMatches > 0 ? Math.round((doneMatches / totalMatches) * 100) : 0;
    const pFill = document.getElementById("tHeroProgressBar") || document.getElementById("tHeroProgressFill");
    const pMatches = document.getElementById("tHeroProgressLabel") || document.getElementById("tHeroProgressMatches");
    const pPct = document.getElementById("tHeroProgressPercent") || document.getElementById("tHeroProgressPct");
    if (pFill) pFill.style.width = `${pct}%`;
    if (pMatches) pMatches.textContent = `Matches: ${doneMatches} / ${totalMatches} Completed`;
    if (pPct) pPct.textContent = `${pct}%`;

    // Render Active Tab Content
    const curTab = activeTourneyDetailTab.replace("tPane", "").replace("t", "").toLowerCase() || "overview";
    switchTournamentTab(curTab);
  }

  function switchTournamentTab(tabKey) {
    // Normalize tabKey (e.g. 'overview', 'teams', 'fixtures', 'points', 'stats', 'rules', 'results')
    let normKey = tabKey.toLowerCase().replace("tpane", "").replace(/^t/, "");
    if (!normKey) normKey = "overview";
    activeTourneyDetailTab = normKey;

    const tourney = getTournamentById(activeTournamentId);
    if (!tourney) return;

    // Update Tab Navigation Buttons
    document.querySelectorAll(".t-nav-tab").forEach(tab => {
      const tKey = (tab.dataset.ttab || tab.dataset.tab || "").toLowerCase().replace("tpane", "").replace(/^t/, "");
      tab.classList.toggle("active", tKey === normKey);
    });

    // Hide all panes
    document.querySelectorAll(".tourney-tab-pane").forEach(pane => {
      pane.style.display = "none";
    });

    // Show active pane matching ID convention
    const capKey = normKey.charAt(0).toUpperCase() + normKey.slice(1);
    const targetPane = document.getElementById(`tPane${capKey}`) || document.getElementById(`pane_t${capKey}`) || document.getElementById(`pane_${normKey}`);
    if (targetPane) {
      targetPane.style.display = "block";
    }

    if (normKey === "overview") {
      renderOverviewTab(tourney);
    } else if (normKey === "teams") {
      renderTeamsTab(tourney);
    } else if (normKey === "fixtures") {
      renderFixturesTab(tourney);
    } else if (normKey === "points") {
      renderPointsTableTab(tourney);
    } else if (normKey === "stats") {
      renderStatsTab(tourney);
    } else if (normKey === "rules") {
      renderRulesTab(tourney);
    } else if (normKey === "results") {
      renderResultsTab(tourney);
    }
  }

  // TAB 1: OVERVIEW
  function renderOverviewTab(tourney) {
    // 0. Key Tournament Overview Dashboard Card Metrics
    const oLogo = document.getElementById("tOverviewLogo");
    const oName = document.getElementById("tOverviewName");
    const oFormat = document.getElementById("tOverviewFormat");
    const oFormatLbl = document.getElementById("tOverviewFormatLabel");
    const oStatus = document.getElementById("tOverviewStatus");
    const oTeams = document.getElementById("tOverviewTotalTeams");
    const oPlayers = document.getElementById("tOverviewTotalPlayers");
    const oMatches = document.getElementById("tOverviewTotalMatches");
    const oCompleted = document.getElementById("tOverviewCompletedMatches");
    const oUpcoming = document.getElementById("tOverviewUpcomingMatches");

    if (oLogo) oLogo.textContent = tourney.logo || "🏆";
    if (oName) oName.textContent = tourney.name || "Tournament Overview";
    if (oFormat) oFormat.textContent = tourney.format || "League";
    if (oFormatLbl) oFormatLbl.textContent = tourney.format || "League";

    if (oStatus) {
      oStatus.textContent = tourney.status || "UPCOMING";
      oStatus.className = `tourney-status-pill status-${tourney.status || 'UPCOMING'}`;
    }

    const teamCount = (tourney.teams || []).length;
    if (oTeams) oTeams.textContent = teamCount;

    const totalPlayersCount = (tourney.teams || []).reduce((acc, tm) => {
      if (tm.players && Array.isArray(tm.players) && tm.players.length > 0) return acc + tm.players.length;
      if (tm.playerCount) return acc + tm.playerCount;
      return acc + 11;
    }, 0);
    if (oPlayers) oPlayers.textContent = totalPlayersCount;

    const totalFixtures = (tourney.fixtures || []).length;
    const completedFixtures = (tourney.fixtures || []).filter(f => f.status === "COMPLETED").length;
    const upcomingFixtures = (tourney.fixtures || []).filter(f => f.status === "UPCOMING" || f.status === "SCHEDULED" || f.status === "LIVE").length;

    if (oMatches) oMatches.textContent = totalFixtures;
    if (oCompleted) oCompleted.textContent = completedFixtures;
    if (oUpcoming) oUpcoming.textContent = upcomingFixtures;

    // 1. Next / Live Match Spotlight
    const nextFixture = (tourney.fixtures || []).find(f => f.status === "LIVE") ||
                        (tourney.fixtures || []).find(f => f.status === "UPCOMING");
    const spotlightCard = document.getElementById("tSpotlightMatchCard") || document.getElementById("tSpotlightCard");

    if (spotlightCard) {
      if (nextFixture) {
        spotlightCard.style.display = "block";
        const isLive = nextFixture.status === "LIVE";
        spotlightCard.innerHTML = `
          <div class="spotlight-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="spotlight-badge" style="background:#ff5a0022; color:#ff7a29; border:1px solid #ff5a0055; padding:4px 10px; border-radius:8px; font-size:12px; font-weight:800;">
              <i class="fa-solid ${isLive ? 'fa-tower-broadcast' : 'fa-fire'}"></i> ${isLive ? 'LIVE MATCH' : nextFixture.stage}
            </span>
            <span style="font-size:12px; color:#aaaaaa;"><i class="fa-solid fa-clock"></i> ${nextFixture.date} • ${nextFixture.time}</span>
          </div>
          <div class="spotlight-matchup" style="display:flex; align-items:center; justify-content:space-around; padding:12px 0;">
            <div class="spotlight-team" style="display:flex; flex-direction:column; align-items:center; gap:6px;">
              <div class="spotlight-team-logo" style="width:48px; height:48px; border-radius:14px; background:#242424; border:1px solid #333333; display:flex; align-items:center; justify-content:center; font-size:24px;">🏏</div>
              <span class="spotlight-team-name" style="font-size:14px; font-weight:800; color:#ffffff;">${nextFixture.teamA}</span>
              ${isLive ? `<span style="color:#ff7a29; font-weight:800; font-size:13px;">${nextFixture.scoreA || '0/0'}</span>` : ''}
            </div>
            <div class="spotlight-vs" style="font-size:16px; font-weight:900; color:#ff5a00; background:#1e1e1e; padding:6px 12px; border-radius:20px; border:1px solid #333333;">VS</div>
            <div class="spotlight-team" style="display:flex; flex-direction:column; align-items:center; gap:6px;">
              <div class="spotlight-team-logo" style="width:48px; height:48px; border-radius:14px; background:#242424; border:1px solid #333333; display:flex; align-items:center; justify-content:center; font-size:24px;">⚡</div>
              <span class="spotlight-team-name" style="font-size:14px; font-weight:800; color:#ffffff;">${nextFixture.teamB}</span>
              ${isLive ? `<span style="color:#ff7a29; font-weight:800; font-size:13px;">${nextFixture.scoreB || '0/0'}</span>` : ''}
            </div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #222222; padding-top:10px; margin-top:8px;">
            <span style="font-size:12px; color:#888888;"><i class="fa-solid fa-location-dot text-orange"></i> ${nextFixture.ground}</span>
            <button type="button" class="fixture-action-btn btn-start-match btn-start-spotlight-match" data-fixture-id="${nextFixture.id}" style="background:#ff5a00; color:#ffffff; border:none; padding:8px 16px; border-radius:8px; font-weight:800; cursor:pointer; font-size:12px;">
              <i class="fa-solid fa-baseball-bat-ball"></i> START MATCH
            </button>
          </div>
        `;
      } else {
        spotlightCard.style.display = "none";
      }
    }

    // 2. Overview Stat Metrics
    const stRuns = document.getElementById("tOverviewTotalRuns") || document.getElementById("tStatTotalRuns");
    const stWkts = document.getElementById("tOverviewTotalWkts") || document.getElementById("tStatTotalWickets");
    const stTopScorer = document.getElementById("tOverviewTopScorer") || document.getElementById("tStatRunsLeader");
    const stTopBowler = document.getElementById("tOverviewTopBowler") || document.getElementById("tStatWicketsLeader");

    if (stRuns) stRuns.textContent = tourney.stats?.totalRuns || 0;
    if (stWkts) stWkts.textContent = tourney.stats?.totalWickets || 0;
    if (stTopScorer) {
      const topB = tourney.stats?.topBatsmen?.[0];
      stTopScorer.textContent = topB ? `${topB.name} (${topB.runs})` : "Awaiting Data";
    }
    if (stTopBowler) {
      const topW = tourney.stats?.topBowlers?.[0];
      stTopBowler.textContent = topW ? `${topW.name} (${topW.wickets}w)` : "Awaiting Data";
    }

    // 3. Mini Standings Preview
    const standingsPreview = document.getElementById("tOverviewStandingsPreview");
    if (standingsPreview) {
      const table = computePointsTable(tourney);
      if (table.length === 0) {
        standingsPreview.innerHTML = `<div style="text-align:center; padding:20px; color:#777777; font-size:12px;">No participating teams registered yet</div>`;
      } else {
        const top4 = table.slice(0, 4);
        standingsPreview.innerHTML = `
          <div class="points-table-card" style="border:none; border-radius:10px;">
            <table class="points-table" style="font-size:12px;">
              <thead>
                <tr>
                  <th style="padding:8px 6px; text-align:center; width:36px;">#</th>
                  <th style="padding:8px 10px; text-align:left;">TEAM</th>
                  <th style="padding:8px 6px; text-align:center;">P</th>
                  <th style="padding:8px 6px; text-align:center;">W</th>
                  <th style="padding:8px 6px; text-align:center;">L</th>
                  <th style="padding:8px 6px; text-align:center;">NRR</th>
                  <th style="padding:8px 6px; text-align:center; font-weight:800; color:#ff7a29;">PTS</th>
                </tr>
              </thead>
              <tbody>
                ${top4.map((r, i) => `
                  <tr>
                    <td style="padding:8px 6px; text-align:center;"><span class="pos-badge ${i < 2 ? 'qualify-q1' : (i < 4 ? 'qualify-el' : '')}">${i + 1}</span></td>
                    <td class="team-cell" style="padding:8px 10px;"><span>${r.logo || '🏏'}</span> <span style="font-weight:700; color:#ffffff;">${r.team}</span></td>
                    <td style="padding:8px 6px; text-align:center; color:#cccccc;">${r.p}</td>
                    <td style="padding:8px 6px; text-align:center; color:#4ade80; font-weight:700;">${r.w}</td>
                    <td style="padding:8px 6px; text-align:center; color:#f87171; font-weight:700;">${r.l}</td>
                    <td style="padding:8px 6px; text-align:center;" class="${r.nrr >= 0 ? 'nrr-pos' : 'nrr-neg'}">${r.nrr > 0 ? '+' : ''}${r.nrr.toFixed(3)}</td>
                    <td style="padding:8px 6px; text-align:center; font-weight:900; color:#ff7a29;" class="pts-cell">${r.pts}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      }
    }

    // 4. Recent & Upcoming Fixtures Preview
    const fixturesPreview = document.getElementById("tOverviewFixturesPreview") || document.getElementById("tOverviewRecentMatches");
    if (fixturesPreview) {
      const recentAndNext = (tourney.fixtures || []).slice(0, 3);
      if (recentAndNext.length === 0) {
        fixturesPreview.innerHTML = `<div style="text-align:center; padding:16px; color:#777777; font-size:12px;">No fixtures scheduled yet</div>`;
      } else {
        fixturesPreview.innerHTML = recentAndNext.map(f => {
          const isDone = f.status === "COMPLETED";
          return `
            <div class="fixture-card" style="background:#1a1a1a; border:1px solid #292929; border-radius:12px; padding:12px; margin-bottom:10px;">
              <div class="fixture-top-bar" style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
                <span class="fixture-stage-pill" style="color:#ff7a29; font-weight:700;">${f.stage}</span>
                <span class="fixture-venue-text" style="color:#888888;"><i class="fa-solid fa-location-dot"></i> ${f.ground}</span>
              </div>
              <div class="fixture-teams-body" style="display:flex; flex-direction:column; gap:6px;">
                <div class="fixture-team-row" style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="fixture-team-left" style="display:flex; align-items:center; gap:8px;">
                    <span class="fixture-team-avatar">🏏</span>
                    <span class="fixture-team-name ${isDone && f.winner === f.teamA ? 'winner-text' : ''}" style="font-weight:700; color:#ffffff;">${f.teamA}</span>
                  </div>
                  <span class="fixture-score-text" style="font-weight:800; color:${isDone ? '#ff7a29' : '#888888'};">${f.scoreA || '-'}</span>
                </div>
                <div class="fixture-team-row" style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="fixture-team-left" style="display:flex; align-items:center; gap:8px;">
                    <span class="fixture-team-avatar">⚡</span>
                    <span class="fixture-team-name ${isDone && f.winner === f.teamB ? 'winner-text' : ''}" style="font-weight:700; color:#ffffff;">${f.teamB}</span>
                  </div>
                  <span class="fixture-score-text" style="font-weight:800; color:${isDone ? '#ff7a29' : '#888888'};">${f.scoreB || '-'}</span>
                </div>
              </div>
              ${isDone ? `
                <div class="fixture-result-bar" style="margin-top:8px; padding-top:8px; border-top:1px solid #262626; font-size:11px; color:#4ade80; font-weight:700;">
                  <i class="fa-solid fa-trophy text-orange"></i> ${f.resultText}
                </div>
              ` : `
                <div style="margin-top:8px; padding-top:8px; border-top:1px solid #262626; display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:11px; color:#777777;"><i class="fa-solid fa-calendar-day"></i> ${f.date}</span>
                  <button type="button" class="btn-start-match" data-fixture-id="${f.id}" style="background:#ff5a00; color:#ffffff; border:none; padding:4px 10px; border-radius:6px; font-weight:700; font-size:11px; cursor:pointer;">
                    Start
                  </button>
                </div>
              `}
            </div>
          `;
        }).join("");
      }
    }
  }

  // Helper: Find assigned group for a team
  function getTeamAssignedGroup(tourney, teamName) {
    if (!tourney || !tourney.groups || !Array.isArray(tourney.groups)) return null;
    for (const g of tourney.groups) {
      if (g.teams && Array.isArray(g.teams)) {
        const found = g.teams.find(tm => (typeof tm === "string" ? tm : tm.name) === teamName);
        if (found) return g;
      }
    }
    return null;
  }

  // TAB 2: TEAMS & GROUP STAGES
  function renderTeamsTab(tourney) {
    const teams = tourney.teams || [];
    const countHeader = document.getElementById("tTeamsTotalHeader") || document.getElementById("tTeamsCountDisplay");
    const countTab = document.getElementById("tTabTeamsCount");
    const gridContainer = document.getElementById("tTeamsListGrid") || document.getElementById("tTeamsGridContainer");
    const groupContainer = document.getElementById("tGroupStageTeamsContainer");
    const regSubcount = document.getElementById("tRegisteredTeamsSubcount");

    if (countHeader) countHeader.textContent = `${teams.length} Teams`;
    if (countTab) countTab.textContent = teams.length;
    if (regSubcount) regSubcount.textContent = `(${teams.length})`;

    // Render Group Management Section
    if (groupContainer) {
      const groups = tourney.groups || [];
      if (groups.length > 0) {
        groupContainer.style.display = "grid";
        groupContainer.innerHTML = groups.map(g => {
          const grpTeams = g.teams || [];
          return `
            <div class="group-card-box" data-group-id="${g.id}">
              <div class="group-card-header">
                <div class="group-card-title-wrap">
                  <h4 class="group-card-title">
                    <i class="fa-solid fa-layer-group text-orange"></i>
                    <span>${g.name}</span>
                  </h4>
                  <span class="group-card-badge">${grpTeams.length} ${grpTeams.length === 1 ? 'Team' : 'Teams'}</span>
                </div>
                <div class="group-card-actions">
                  <button type="button" class="btn-group-header-action add-team btn-add-team-to-group" data-group-id="${g.id}" title="Add team to this group">
                    <i class="fa-solid fa-plus"></i> Add Team
                  </button>
                  <button type="button" class="btn-group-header-action btn-edit-group" data-group-id="${g.id}" title="Rename Group">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button type="button" class="btn-group-header-action danger btn-delete-group" data-group-id="${g.id}" title="Delete Group">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>

              <div class="group-teams-list">
                ${grpTeams.length > 0 ? grpTeams.map(tm => {
                  const tName = typeof tm === "string" ? tm : tm.name;
                  const tLogo = (typeof tm === "object" && tm.logo) ? tm.logo : "🏏";
                  const tCap = (typeof tm === "object" && tm.captain) ? `Cap: ${tm.captain}` : "Squad Registered";

                  return `
                    <div class="group-team-item">
                      <div class="group-team-info-left">
                        <div class="group-team-logo">${tLogo}</div>
                        <div class="group-team-meta">
                          <div class="group-team-name">${tName}</div>
                          <div class="group-team-sub"><i class="fa-solid fa-users"></i> ${tCap}</div>
                        </div>
                      </div>
                      <div class="group-team-actions">
                        <button type="button" class="btn-team-group-action btn-move-team-group" data-team-name="${tName}" data-group-id="${g.id}" title="Move team to another group">
                          <i class="fa-solid fa-arrow-right-arrow-left text-orange"></i> Move
                        </button>
                        <button type="button" class="btn-team-group-action danger btn-remove-team-from-group" data-team-name="${tName}" data-group-id="${g.id}" title="Remove team from this group">
                          <i class="fa-solid fa-xmark"></i>
                        </button>
                      </div>
                    </div>
                  `;
                }).join("") : `
                  <div class="group-teams-empty">
                    <i class="fa-solid fa-users" style="font-size:18px; color:#555555;"></i>
                    <span>No teams in this group yet.</span>
                    <button type="button" class="btn-group-header-action add-team btn-add-team-to-group" data-group-id="${g.id}" style="margin-top:4px;">
                      <i class="fa-solid fa-plus"></i> Assign Team
                    </button>
                  </div>
                `}
              </div>
            </div>
          `;
        }).join("");
      } else {
        groupContainer.style.display = "none";
      }
    }

    if (!gridContainer) return;

    if (teams.length === 0) {
      gridContainer.innerHTML = `<div style="text-align:center; padding:30px; color:#777777;">No participating clubs registered</div>`;
      return;
    }

    gridContainer.innerHTML = teams.map(t => {
      const pCount = t.playerCount || (t.players ? t.players.length : 11);
      const cap = t.captain ? `Cap: ${t.captain}` : "Squad Set";
      const isMyTeam = t.name.toLowerCase().includes("yuva") || t.id === "club_my_team";
      const assignedGroup = getTeamAssignedGroup(tourney, t.name);
      const hasTourneyGroups = tourney.groups && tourney.groups.length > 0;

      return `
        <div class="tourney-team-card" data-team-name="${t.name}">
          <div class="team-card-left">
            <div class="team-card-logo-badge">${t.logo || "🏏"}</div>
            <div class="team-card-meta">
              <h4 class="team-card-title">${t.name} ${isMyTeam ? '<span style="color:#ff7a29; font-size:11px;">(My Team)</span>' : ''}</h4>
              <span class="team-card-sub"><i class="fa-solid fa-users"></i> ${pCount} Players • <i class="fa-solid fa-crown text-gold"></i> ${cap}</span>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; justify-content:flex-end;">
            ${hasTourneyGroups ? (
              assignedGroup ? `
                <span class="team-card-group-pill" title="Assigned to ${assignedGroup.name}">
                  <i class="fa-solid fa-layer-group"></i> ${assignedGroup.name}
                </span>
              ` : `
                <span class="team-card-group-pill unassigned" title="Not assigned to any group">
                  <i class="fa-solid fa-circle-question"></i> Unassigned
                </span>
              `
            ) : ''}
            <span class="team-card-badge-pill" style="background:#16a34a22; color:#4ade80; border:1px solid #16a34a55; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:700;"><i class="fa-solid fa-check-circle"></i> Registered</span>
            ${tourney.status === "UPCOMING" ? `
              <button type="button" class="btn-remove-tourney-team" data-team-name="${t.name}" style="background:transparent; border:none; color:#f87171; cursor:pointer; padding:4px;" title="Remove Team">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join("");
  }

  // TAB 3: FIXTURES & SCHEDULE
  function renderFixturesTab(tourney) {
    const fixtures = tourney.fixtures || [];
    const container = document.getElementById("tFixturesTimelineContainer") || document.getElementById("tFixturesListContainer");

    // Update Fixture Status Counts
    const allC = fixtures.length;
    const upC = fixtures.filter(f => f.status === "UPCOMING").length;
    const liveC = fixtures.filter(f => f.status === "LIVE").length;
    const doneC = fixtures.filter(f => f.status === "COMPLETED").length;

    const elAll = document.getElementById("tFixCountAll");
    const elUp = document.getElementById("tFixCountUpcoming");
    const elLive = document.getElementById("tFixCountLive");
    const elDone = document.getElementById("tFixCountCompleted");
    if (elAll) elAll.textContent = allC;
    if (elUp) elUp.textContent = upC;
    if (elLive) elLive.textContent = liveC;
    if (elDone) elDone.textContent = doneC;

    if (!container) return;

    let filtered = fixtures;
    if (activeTourneyFixtureFilter === "UPCOMING") {
      filtered = fixtures.filter(f => f.status === "UPCOMING");
    } else if (activeTourneyFixtureFilter === "LIVE") {
      filtered = fixtures.filter(f => f.status === "LIVE");
    } else if (activeTourneyFixtureFilter === "COMPLETED") {
      filtered = fixtures.filter(f => f.status === "COMPLETED");
    }

    if (filtered.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding:30px; color:#777777;">No fixtures found in this view</div>`;
      return;
    }

    container.innerHTML = filtered.map(f => {
      const isDone = f.status === "COMPLETED";
      const isLive = f.status === "LIVE";

      return `
        <div class="fixture-card ${isLive ? 'is-live' : ''}" data-fixture-id="${f.id}">
          <div class="fixture-top-bar">
            <div style="display:flex; align-items:center; gap:6px;">
              <span class="fixture-stage-pill">${f.stage}</span>
              ${f.group ? `<span class="fixture-group-pill"><i class="fa-solid fa-layer-group"></i> Group ${f.group}</span>` : ''}
            </div>
            <span class="fixture-venue-text"><i class="fa-solid fa-location-dot"></i> ${f.ground}</span>
          </div>

          <div class="fixture-teams-body">
            <div class="fixture-team-row">
              <div class="fixture-team-left">
                <span class="fixture-team-avatar">🏏</span>
                <span class="fixture-team-name ${isDone && f.winner === f.teamA ? 'winner-text' : ''}">${f.teamA}</span>
              </div>
              <span class="fixture-score-text">${f.scoreA || '-'}</span>
            </div>

            <div class="fixture-team-row">
              <div class="fixture-team-left">
                <span class="fixture-team-avatar">⚡</span>
                <span class="fixture-team-name ${isDone && f.winner === f.teamB ? 'winner-text' : ''}">${f.teamB}</span>
              </div>
              <span class="fixture-score-text">${f.scoreB || '-'}</span>
            </div>
          </div>

          ${isDone ? `
            <div class="fixture-result-bar">
              <i class="fa-solid fa-trophy text-orange"></i> ${f.resultText} ${f.pom ? `• 🌟 MoM: ${f.pom}` : ''}
            </div>
          ` : ''}

          <div class="fixture-actions-row">
            <span class="fixture-schedule-time"><i class="fa-solid fa-calendar-day"></i> ${f.date} at ${f.time}</span>
            <div style="display:flex; gap:6px;">
              ${!isDone ? `
                <button type="button" class="fixture-action-btn btn-edit-fixture" data-fixture-id="${f.id}" title="Edit Schedule">
                  <i class="fa-solid fa-pen"></i> Edit
                </button>
                <button type="button" class="fixture-action-btn btn-start-match" data-fixture-id="${f.id}">
                  <i class="fa-solid fa-baseball-bat-ball"></i> Start
                </button>
              ` : `
                <button type="button" class="fixture-action-btn btn-view-scorecard" data-fixture-id="${f.id}">
                  <i class="fa-solid fa-chart-column"></i> Scorecard
                </button>
              `}
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // TAB 4: POINTS TABLE & NRR
  function renderPointsTableTab(tourney) {
    const groupTabsWrap = document.getElementById("tPointsGroupTabsRow") || document.getElementById("tPointsGroupTabs");
    const container = document.getElementById("tPointsTableContainer") || document.getElementById("tPointsTableBody");
    if (!container) return;

    const hasGroups = tourney.groups && Array.isArray(tourney.groups) && tourney.groups.length > 0;

    // Show/hide group tabs dynamically based on tournament groups
    if (groupTabsWrap) {
      if (hasGroups) {
        // Validate active group tab
        if (activeTourneyGroupTab !== "all" && !tourney.groups.some(g => g.id === activeTourneyGroupTab || g.name === activeTourneyGroupTab)) {
          activeTourneyGroupTab = "all";
        }

        groupTabsWrap.style.display = "flex";
        groupTabsWrap.innerHTML = `
          <button type="button" class="p-group-tab ${activeTourneyGroupTab === 'all' ? 'active' : ''}" data-ptgroup="all" data-group="all">All Groups</button>
          ${tourney.groups.map(g => `
            <button type="button" class="p-group-tab ${activeTourneyGroupTab === g.id ? 'active' : ''}" data-ptgroup="${g.id}" data-group="${g.id}">
              ${g.name} (${(g.teams || []).length})
            </button>
          `).join("")}
        `;
      } else {
        groupTabsWrap.style.display = "none";
        activeTourneyGroupTab = "all";
      }
    }

    let teamsToCompute = tourney.teams || [];
    let groupDisplayName = "";
    if (hasGroups && activeTourneyGroupTab !== "all") {
      const grp = tourney.groups.find(g => g.id === activeTourneyGroupTab || g.name === activeTourneyGroupTab);
      if (grp) {
        teamsToCompute = grp.teams || [];
        groupDisplayName = grp.name;
      }
    }

    const table = computePointsTable(tourney, teamsToCompute);
    const completedMatches = (tourney.fixtures || []).filter(f => f.status === "COMPLETED" && !f.isPlayoff);
    const qualifyLimit = hasGroups ? 2 : 4;

    const ptsWin = (tourney.rules && typeof tourney.rules.ptsWin === "number") ? tourney.rules.ptsWin : 2;
    const ptsTie = (tourney.rules && typeof tourney.rules.ptsTie === "number") ? tourney.rules.ptsTie : 1;
    const ptsNR = (tourney.rules && typeof tourney.rules.ptsNR === "number") ? tourney.rules.ptsNR : 1;
    const ptsLoss = (tourney.rules && typeof tourney.rules.ptsLoss === "number") ? tourney.rules.ptsLoss : 0;

    if (table.length === 0) {
      if (hasGroups && activeTourneyGroupTab !== "all") {
        container.innerHTML = `
          <div class="points-table-empty-box">
            <div class="points-table-empty-icon"><i class="fa-solid fa-layer-group"></i></div>
            <h4 style="font-size:15px; font-weight:800; color:#ffffff; margin:0;">No Teams in ${groupDisplayName || 'this Group'}</h4>
            <p style="font-size:12px; color:#888888; margin:0; max-width:320px;">Use the Teams tab to assign tournament clubs to this group to track group standings.</p>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="points-table-empty-box">
            <div class="points-table-empty-icon"><i class="fa-solid fa-table-list"></i></div>
            <h4 style="font-size:15px; font-weight:800; color:#ffffff; margin:0;">No Teams in Tournament</h4>
            <p style="font-size:12px; color:#888888; margin:0; max-width:320px;">Add participating clubs in the Teams tab to generate the league standings table and track team rankings.</p>
          </div>
        `;
      }
      return;
    }

    const pendingBannerHtml = completedMatches.length === 0 ? `
      <div class="points-table-pending-banner">
        <i class="fa-solid fa-circle-info text-orange" style="font-size:15px; flex-shrink:0;"></i>
        <span>League stage matches scheduled. Standings and Net Run Rate (NRR) will update in real-time as match results are recorded.</span>
      </div>
    ` : "";

    container.innerHTML = `
      ${pendingBannerHtml}
      <div class="points-table-card">
        <table class="points-table">
          <thead>
            <tr>
              <th style="padding:10px 8px; text-align:center; width:44px;">POS</th>
              <th style="padding:10px 12px; text-align:left;">TEAM</th>
              <th style="padding:10px 8px; text-align:center; width:40px;">P</th>
              <th style="padding:10px 8px; text-align:center; width:40px;">W</th>
              <th style="padding:10px 8px; text-align:center; width:40px;">L</th>
              <th style="padding:10px 8px; text-align:center; width:40px;">T</th>
              <th style="padding:10px 8px; text-align:center; width:40px;">NR</th>
              <th style="padding:10px 8px; text-align:center; width:52px; font-weight:800; color:#ff7a29;">PTS</th>
              <th style="padding:10px 8px; text-align:center; width:64px;">NRR</th>
              <th style="padding:10px 8px; text-align:center; width:100px;">FORM</th>
            </tr>
          </thead>
          <tbody>
            ${table.map((r, idx) => {
              const isTop2 = idx < 2;
              const isTop4 = idx < qualifyLimit;
              const badgeClass = isTop2 ? "qualify-q1" : (isTop4 ? "qualify-el" : "");

              const formHtml = r.form.length > 0 ? r.form.slice(-5).map(fm => {
                const cls = fm === "W" ? "form-w" : (fm === "L" ? "form-l" : (fm === "T" ? "form-t" : "form-nr"));
                return `<span class="form-pill ${cls}">${fm}</span>`;
              }).join("") : `<span style="color:#555555; font-size:11px;">-</span>`;

              return `
                <tr style="${isTop4 ? 'background:rgba(255,90,0,0.03);' : ''}">
                  <td style="padding:12px 8px; text-align:center;">
                    <span class="pos-badge ${badgeClass}">${idx + 1}</span>
                  </td>
                  <td class="team-cell" style="padding:12px 12px;">
                    <span style="font-size:16px;">${r.logo || '🏏'}</span>
                    <span style="font-weight:700; color:#ffffff;">${r.team}</span>
                  </td>
                  <td style="padding:12px 8px; text-align:center; color:#cccccc;">${r.p}</td>
                  <td style="padding:12px 8px; text-align:center; color:#4ade80; font-weight:700;">${r.w}</td>
                  <td style="padding:12px 8px; text-align:center; color:#f87171; font-weight:700;">${r.l}</td>
                  <td style="padding:12px 8px; text-align:center; color:#94a3b8;">${r.t}</td>
                  <td style="padding:12px 8px; text-align:center; color:#64748b;">${r.nr}</td>
                  <td style="padding:12px 8px; text-align:center; font-weight:900; color:#ff7a29; font-size:14px;" class="pts-cell">${r.pts}</td>
                  <td style="padding:12px 8px; text-align:center;" class="${r.nrr > 0 ? 'nrr-pos' : (r.nrr < 0 ? 'nrr-neg' : '')}">${r.nrr > 0 ? '+' : ''}${r.nrr.toFixed(3)}</td>
                  <td style="padding:12px 8px; text-align:center;">${formHtml}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>

      <div class="points-table-legend" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding:12px 6px; font-size:11px; color:#888888; border-top:1px solid #222222; margin-top:10px;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pos-badge qualify-q1">1</span>
            <span>Top ${qualifyLimit} Qualify for ${hasGroups ? 'Knockouts' : 'Playoffs'}</span>
          </div>
          <div style="display:flex; align-items:center; gap:4px;">
            <span class="form-pill form-w">W</span> Win (${ptsWin} pts)
          </div>
          <div style="display:flex; align-items:center; gap:4px;">
            <span class="form-pill form-t">T</span> Tie (${ptsTie} pt)
          </div>
          <div style="display:flex; align-items:center; gap:4px;">
            <span class="form-pill form-nr">NR</span> No Result (${ptsNR} pt)
          </div>
        </div>
        <div style="color:#666666; font-size:10px;">
          Tiebreaker: Points &gt; NRR &gt; Wins &gt; Runs
        </div>
      </div>
    `;
  }

  // TAB 5: STATS LEADERS
  function renderStatsTab(tourney) {
    const container = document.getElementById("tStatsLeaderboardContainer");
    if (!container) return;

    const topB = tourney.stats?.topBatsmen?.[0];
    const topW = tourney.stats?.topBowlers?.[0];

    let categoryTableHtml = "";
    if (activeTourneyStatsCategory === "batting") {
      const list = tourney.stats?.topBatsmen || [];
      categoryTableHtml = `
        <table class="table-custom" style="width:100%; border-collapse:collapse; margin-top:16px;">
          <thead>
            <tr style="border-bottom:2px solid #333333; color:#aaaaaa; font-size:12px; text-align:left;">
              <th style="padding:10px 8px;">Rank</th>
              <th style="padding:10px 8px;">Batsman</th>
              <th style="padding:10px 8px; text-align:center;">Mat</th>
              <th style="padding:10px 8px; text-align:center; font-weight:800; color:#ff7a29;">Runs</th>
              <th style="padding:10px 8px; text-align:center;">HS</th>
              <th style="padding:10px 8px; text-align:center;">Avg</th>
              <th style="padding:10px 8px; text-align:center;">SR</th>
              <th style="padding:10px 8px; text-align:center;">6s</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((b, i) => `
              <tr style="border-bottom:1px solid #222222;">
                <td style="padding:10px 8px;"><span class="pos-badge ${i === 0 ? 'qualify-zone' : ''}">${i + 1}</span></td>
                <td class="team-cell" style="padding:10px 8px;"><div><b style="color:#ffffff;">${b.name}</b><br><small style="color:#888888;">${b.team}</small></div></td>
                <td style="padding:10px 8px; text-align:center; color:#cccccc;">${b.matches}</td>
                <td style="padding:10px 8px; text-align:center; font-weight:800; color:#ff7a29; font-size:14px;">${b.runs}</td>
                <td style="padding:10px 8px; text-align:center; color:#ffffff;">${b.hs}</td>
                <td style="padding:10px 8px; text-align:center; color:#cccccc;">${b.avg}</td>
                <td style="padding:10px 8px; text-align:center; color:#cccccc;">${b.sr}</td>
                <td style="padding:10px 8px; text-align:center; font-weight:700; color:#ff5a00;">${b.sixes || 0}</td>
              </tr>
            `).join("") || `<tr><td colspan="8" style="padding:30px; text-align:center; color:#777777;">No tournament batting stats logged yet</td></tr>`}
          </tbody>
        </table>
      `;
    } else if (activeTourneyStatsCategory === "bowling") {
      const list = tourney.stats?.topBowlers || [];
      categoryTableHtml = `
        <table class="table-custom" style="width:100%; border-collapse:collapse; margin-top:16px;">
          <thead>
            <tr style="border-bottom:2px solid #333333; color:#aaaaaa; font-size:12px; text-align:left;">
              <th style="padding:10px 8px;">Rank</th>
              <th style="padding:10px 8px;">Bowler</th>
              <th style="padding:10px 8px; text-align:center;">Mat</th>
              <th style="padding:10px 8px; text-align:center; font-weight:800; color:#c084fc;">Wkts</th>
              <th style="padding:10px 8px; text-align:center;">Best</th>
              <th style="padding:10px 8px; text-align:center;">Econ</th>
              <th style="padding:10px 8px; text-align:center;">Dots</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((w, i) => `
              <tr style="border-bottom:1px solid #222222;">
                <td style="padding:10px 8px;"><span class="pos-badge ${i === 0 ? 'qualify-zone' : ''}">${i + 1}</span></td>
                <td class="team-cell" style="padding:10px 8px;"><div><b style="color:#ffffff;">${w.name}</b><br><small style="color:#888888;">${w.team}</small></div></td>
                <td style="padding:10px 8px; text-align:center; color:#cccccc;">${w.matches}</td>
                <td style="padding:10px 8px; text-align:center; font-weight:800; color:#c084fc; font-size:14px;">${w.wickets}</td>
                <td style="padding:10px 8px; text-align:center; color:#ffffff;">${w.best}</td>
                <td style="padding:10px 8px; text-align:center; color:#cccccc;">${w.econ}</td>
                <td style="padding:10px 8px; text-align:center; color:#888888;">${w.dots || 0}</td>
              </tr>
            `).join("") || `<tr><td colspan="7" style="padding:30px; text-align:center; color:#777777;">No tournament bowling stats logged yet</td></tr>`}
          </tbody>
        </table>
      `;
    } else if (activeTourneyStatsCategory === "boundaries") {
      const list = tourney.stats?.topBatsmen || [];
      categoryTableHtml = `
        <table class="table-custom" style="width:100%; border-collapse:collapse; margin-top:16px;">
          <thead>
            <tr style="border-bottom:2px solid #333333; color:#aaaaaa; font-size:12px; text-align:left;">
              <th style="padding:10px 8px;">Rank</th>
              <th style="padding:10px 8px;">Player</th>
              <th style="padding:10px 8px;">Team</th>
              <th style="padding:10px 8px; text-align:center;">Fours (4s)</th>
              <th style="padding:10px 8px; text-align:center; color:#ff5a00; font-weight:800;">Sixes (6s)</th>
              <th style="padding:10px 8px; text-align:center; font-weight:800; color:#ff7a29;">Boundary Runs</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((b, i) => {
              const fours = Math.floor((b.runs * 0.4) / 4);
              const sixes = b.sixes || 0;
              const bRuns = (fours * 4) + (sixes * 6);
              return `
                <tr style="border-bottom:1px solid #222222;">
                  <td style="padding:10px 8px;"><span class="pos-badge">${i + 1}</span></td>
                  <td class="team-cell" style="padding:10px 8px; font-weight:700; color:#ffffff;">${b.name}</td>
                  <td style="padding:10px 8px; color:#aaaaaa;">${b.team}</td>
                  <td style="padding:10px 8px; text-align:center; color:#cccccc;">${fours}</td>
                  <td style="padding:10px 8px; text-align:center; color:#ff7a29; font-weight:800;">${sixes}</td>
                  <td style="padding:10px 8px; text-align:center; font-weight:800; color:#ffffff;">${bRuns}</td>
                </tr>
              `;
            }).join("") || `<tr><td colspan="6" style="padding:30px; text-align:center; color:#777777;">No boundary stats logged yet</td></tr>`}
          </tbody>
        </table>
      `;
    }

    container.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px; margin-bottom:16px;">
        <!-- ORANGE CAP -->
        <div class="cap-card orange" style="background:#1e1e1e; border:2px solid #ff5a0044; border-radius:14px; padding:16px;">
          <span class="cap-badge-tag orange" style="background:#ff5a0022; color:#ff7a29; font-size:11px; font-weight:800; padding:3px 8px; border-radius:6px;">🟠 ORANGE CAP LEADER</span>
          ${topB ? `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
              <div style="display:flex; align-items:center; gap:12px;">
                <div style="width:48px; height:48px; border-radius:12px; background:#292929; border:2px solid #ff5a00; display:flex; align-items:center; justify-content:center; font-size:24px;">🏏</div>
                <div>
                  <h4 style="font-size:15px; font-weight:800; color:#ffffff; margin:0 0 2px 0;">${topB.name}</h4>
                  <span style="font-size:12px; color:#aaaaaa;">${topB.team}</span>
                </div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:22px; font-weight:900; color:#ff7a29;">${topB.runs} <span style="font-size:12px; color:#888888;">Runs</span></div>
                <span style="font-size:11px; color:#aaaaaa;">Avg: ${topB.avg} • SR: ${topB.sr}</span>
              </div>
            </div>
          ` : `<p style="color:#777; margin-top:10px; font-size:12px;">Awaiting batting records</p>`}
        </div>

        <!-- PURPLE CAP -->
        <div class="cap-card purple" style="background:#1e1e1e; border:2px solid #a855f744; border-radius:14px; padding:16px;">
          <span class="cap-badge-tag purple" style="background:#a855f722; color:#c084fc; font-size:11px; font-weight:800; padding:3px 8px; border-radius:6px;">🟣 PURPLE CAP LEADER</span>
          ${topW ? `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
              <div style="display:flex; align-items:center; gap:12px;">
                <div style="width:48px; height:48px; border-radius:12px; background:#292929; border:2px solid #a855f7; display:flex; align-items:center; justify-content:center; font-size:24px;">🎯</div>
                <div>
                  <h4 style="font-size:15px; font-weight:800; color:#ffffff; margin:0 0 2px 0;">${topW.name}</h4>
                  <span style="font-size:12px; color:#aaaaaa;">${topW.team}</span>
                </div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:22px; font-weight:900; color:#c084fc;">${topW.wickets} <span style="font-size:12px; color:#888888;">Wkts</span></div>
                <span style="font-size:11px; color:#aaaaaa;">Econ: ${topW.econ} • Best: ${topW.best}</span>
              </div>
            </div>
          ` : `<p style="color:#777; margin-top:10px; font-size:12px;">Awaiting bowling records</p>`}
        </div>
      </div>

      <div class="leaderboard-table-wrap" style="background:#1e1e1e; border:1px solid #333333; border-radius:14px; padding:16px;">
        ${categoryTableHtml}
      </div>
    `;
  }

  // TAB 6: RULES
  function renderRulesTab(tourney) {
    const container = document.getElementById("tRulesContainer");
    if (!container) return;

    container.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div class="rule-detail-card" style="background:#1e1e1e; border:1px solid #333333; border-radius:14px; padding:16px;">
          <h4 style="color:#ff7a29; margin:0 0 8px 0; font-size:15px; font-weight:800;"><i class="fa-solid fa-sitemap"></i> Tournament Format & Structure</h4>
          <p style="color:#cccccc; font-size:13px; line-height:1.6; margin:0;">
            This tournament follows the <b>${tourney.format}</b> format with <b>${tourney.overs || 20} overs</b> per innings. Teams compete in high-stakes matches to earn points and qualify for the championship playoffs.
          </p>
        </div>

        <div class="rule-detail-card" style="background:#1e1e1e; border:1px solid #333333; border-radius:14px; padding:16px;">
          <h4 style="color:#ff7a29; margin:0 0 8px 0; font-size:15px; font-weight:800;"><i class="fa-solid fa-table"></i> Points Awarding System</h4>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; margin-top:8px;">
            <div style="background:#252525; padding:10px; border-radius:8px; text-align:center;">
              <span style="font-size:12px; color:#888888;">Match Win</span>
              <div style="font-size:18px; font-weight:900; color:#4ade80;">+${tourney.rules?.ptsWin || 2} PTS</div>
            </div>
            <div style="background:#252525; padding:10px; border-radius:8px; text-align:center;">
              <span style="font-size:12px; color:#888888;">Match Tie / NR</span>
              <div style="font-size:18px; font-weight:900; color:#fbbf24;">+${tourney.rules?.ptsTie || 1} PTS</div>
            </div>
            <div style="background:#252525; padding:10px; border-radius:8px; text-align:center;">
              <span style="font-size:12px; color:#888888;">Match Loss</span>
              <div style="font-size:18px; font-weight:900; color:#f87171;">0 PTS</div>
            </div>
          </div>
        </div>

        <div class="rule-detail-card" style="background:#1e1e1e; border:1px solid #333333; border-radius:14px; padding:16px;">
          <h4 style="color:#ff7a29; margin:0 0 8px 0; font-size:15px; font-weight:800;"><i class="fa-solid fa-stopwatch"></i> Bowling Restrictions & Super Over</h4>
          <ul style="color:#cccccc; font-size:13px; line-height:1.7; margin:0; padding-left:20px;">
            <li><b>Bowler Quota:</b> Maximum of <b>${tourney.rules?.maxOversBowler || 4} overs</b> per bowler in an innings.</li>
            <li><b>Tiebreaker:</b> ${tourney.rules?.superOver !== false ? 'In the event of a tied score in the playoffs, a 1-over eliminator (Super Over) is conducted.' : 'Points are split evenly.'}</li>
            <li><b>Net Run Rate:</b> Standard ICC NRR formula applied: (Runs Scored / Overs Faced) - (Runs Conceded / Overs Bowled).</li>
          </ul>
        </div>
      </div>
    `;
  }

  // TAB 7: RESULTS & PLAYOFF BRACKET
  function renderResultsTab(tourney) {
    const bracketContainer = document.getElementById("tPlayoffBracketContainer");
    const awardsGrid = document.getElementById("tAwardsGridContainer");

    // Bracket
    if (bracketContainer) {
      const playoffs = (tourney.fixtures || []).filter(f => f.isPlayoff || f.stage.toLowerCase().includes("final") || f.stage.toLowerCase().includes("qualifier") || f.stage.toLowerCase().includes("eliminator") || f.stage.toLowerCase().includes("semi"));

      if (playoffs.length === 0) {
        bracketContainer.innerHTML = `<div style="text-align:center; padding:20px; color:#777777;">No playoff fixtures for this format</div>`;
      } else {
        bracketContainer.innerHTML = playoffs.map(p => `
          <div class="bracket-match-node" style="background:#1e1e1e; border:1px solid #333333; border-radius:14px; padding:14px; margin-bottom:12px;">
            <div class="bracket-node-header" style="display:flex; justify-content:space-between; margin-bottom:10px;">
              <span style="color:#ff7a29; font-weight:800; font-size:13px;"><i class="fa-solid fa-trophy"></i> ${p.stage}</span>
              <span style="color:#888888; font-size:11px;">${p.date} • ${p.ground}</span>
            </div>
            <div class="fixture-teams-body" style="display:flex; flex-direction:column; gap:6px;">
              <div class="fixture-team-row" style="display:flex; justify-content:space-between; align-items:center;">
                <div class="fixture-team-left" style="display:flex; align-items:center; gap:8px;">
                  <span class="fixture-team-avatar">🏏</span>
                  <span class="fixture-team-name ${p.winner === p.teamA ? 'winner-text' : ''}" style="font-weight:700; color:#ffffff;">${p.teamA}</span>
                </div>
                <span class="fixture-score-text" style="font-weight:800; color:#ff7a29;">${p.scoreA || '-'}</span>
              </div>
              <div class="fixture-team-row" style="display:flex; justify-content:space-between; align-items:center;">
                <div class="fixture-team-left" style="display:flex; align-items:center; gap:8px;">
                  <span class="fixture-team-avatar">⚡</span>
                  <span class="fixture-team-name ${p.winner === p.teamB ? 'winner-text' : ''}" style="font-weight:700; color:#ffffff;">${p.teamB}</span>
                </div>
                <span class="fixture-score-text" style="font-weight:800; color:#ff7a29;">${p.scoreB || '-'}</span>
              </div>
            </div>
            ${p.status === "COMPLETED" ? `
              <div class="fixture-result-bar" style="margin-top:10px; padding-top:8px; border-top:1px solid #262626; color:#4ade80; font-weight:700; font-size:12px;">
                <i class="fa-solid fa-check-circle"></i> ${p.resultText}
              </div>
            ` : `
              <div style="display:flex; justify-content:flex-end; margin-top:10px;">
                <button type="button" class="fixture-action-btn btn-start-match" data-fixture-id="${p.id}" style="background:#ff5a00; color:#ffffff; border:none; padding:6px 14px; border-radius:8px; font-weight:800; font-size:12px; cursor:pointer;">
                  <i class="fa-solid fa-baseball-bat-ball"></i> Start Match
                </button>
              </div>
            `}
          </div>
        `).join("");
      }
    }

    // Awards Section
    if (awardsGrid) {
      const topB = tourney.stats?.topBatsmen?.[0];
      const topW = tourney.stats?.topBowlers?.[0];

      awardsGrid.innerHTML = `
        <div style="background:#1e1e1e; border:1px solid #333333; border-radius:12px; padding:14px; display:flex; align-items:center; gap:12px;">
          <div style="font-size:28px;">🏆</div>
          <div>
            <span style="font-size:11px; color:#ff7a29; font-weight:800;">CHAMPION</span>
            <h4 style="margin:2px 0 0 0; color:#ffffff; font-size:15px; font-weight:800;">${tourney.winner || 'In Progress'}</h4>
          </div>
        </div>
        <div style="background:#1e1e1e; border:1px solid #333333; border-radius:12px; padding:14px; display:flex; align-items:center; gap:12px;">
          <div style="font-size:28px;">🟠</div>
          <div>
            <span style="font-size:11px; color:#ff7a29; font-weight:800;">ORANGE CAP WINNER</span>
            <h4 style="margin:2px 0 0 0; color:#ffffff; font-size:15px; font-weight:800;">${topB ? `${topB.name} (${topB.runs} Runs)` : 'TBD'}</h4>
          </div>
        </div>
        <div style="background:#1e1e1e; border:1px solid #333333; border-radius:12px; padding:14px; display:flex; align-items:center; gap:12px;">
          <div style="font-size:28px;">🟣</div>
          <div>
            <span style="font-size:11px; color:#c084fc; font-weight:800;">PURPLE CAP WINNER</span>
            <h4 style="margin:2px 0 0 0; color:#ffffff; font-size:15px; font-weight:800;">${topW ? `${topW.name} (${topW.wickets} Wkts)` : 'TBD'}</h4>
          </div>
        </div>
        <div style="background:#1e1e1e; border:1px solid #333333; border-radius:12px; padding:14px; display:flex; align-items:center; gap:12px;">
          <div style="font-size:28px;">⚡</div>
          <div>
            <span style="font-size:11px; color:#38bdf8; font-weight:800;">MAXIMUM SIXES AWARD</span>
            <h4 style="margin:2px 0 0 0; color:#ffffff; font-size:15px; font-weight:800;">${topB ? `${topB.name} (${topB.sixes || 8} Sixes)` : 'TBD'}</h4>
          </div>
        </div>
      `;
    }
  }

  // 7. CREATE TOURNAMENT WIZARD CONTROLLER
  function openCreateTournamentWizard() {
    wizardSelectedTeams = [];
    const modal = document.getElementById("createTournamentModal");
    if (!modal) return;

    // Reset fields
    const nameInput = document.getElementById("inputTourneyName");
    const startDateInput = document.getElementById("inputTourneyStartDate");
    const endDateInput = document.getElementById("inputTourneyEndDate");

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const nextMonth = new Date(Date.now() + 86400000 * 30);
    const yyyy2 = nextMonth.getFullYear();
    const mm2 = String(nextMonth.getMonth() + 1).padStart(2, "0");
    const dd2 = String(nextMonth.getDate()).padStart(2, "0");

    if (nameInput) nameInput.value = "";
    if (startDateInput) startDateInput.value = `${yyyy}-${mm}-${dd}`;
    if (endDateInput) endDateInput.value = `${yyyy2}-${mm2}-${dd2}`;

    setWizardStepPane(1);
    modal.style.display = "flex";
  }

  function setWizardStepPane(stepNum) {
    [1, 2, 3].forEach(s => {
      const tab = document.getElementById(`wStepTab${s}`);
      const pane = document.getElementById(`wStepPane${s}`);
      if (tab) tab.classList.toggle("active", s === stepNum);
      if (pane) pane.style.display = s === stepNum ? "flex" : "none";
    });

    if (stepNum === 2) {
      renderWizardTeamsSelection();
    }
  }

  function renderWizardTeamsSelection() {
    const clubs = getAvailableClubsList();
    const container = document.getElementById("wizardTeamsListContainer");
    const countBadge = document.getElementById("wizardSelectedTeamsCount");

    // Auto-select first 6 if empty
    if (wizardSelectedTeams.length === 0) {
      wizardSelectedTeams = clubs.slice(0, 6).map(c => c.name);
    }

    if (countBadge) countBadge.textContent = wizardSelectedTeams.length;
    if (!container) return;

    container.innerHTML = clubs.map(c => {
      const isSel = wizardSelectedTeams.includes(c.name);
      return `
        <div class="w-team-select-card ${isSel ? 'selected' : ''}" data-team-name="${c.name}">
          <div class="w-team-info-left">
            <div class="w-team-avatar">${c.logo || '🏏'}</div>
            <div>
              <h4 style="font-size:13px; font-weight:800; color:#ffffff; margin:0 0 2px 0;">${c.name}</h4>
              <span style="font-size:11px; color:#888888;">${c.city} • ${c.playerCount} Players</span>
            </div>
          </div>
          <div>
            <i class="fa-solid ${isSel ? 'fa-circle-check text-orange' : 'fa-circle'}" style="font-size:18px; color:${isSel ? '#ff5a00' : '#444444'};"></i>
          </div>
        </div>
      `;
    }).join("");
  }

  // 8. EVENT LISTENERS FOR TOURNAMENT SYSTEM
  const btnTopCreateTourney = document.getElementById("btnTopCreateTourney");
  if (btnTopCreateTourney) {
    btnTopCreateTourney.addEventListener("click", openCreateTournamentWizard);
  }

  const btnEmptyCreateTourney = document.getElementById("btnEmptyCreateTourney");
  if (btnEmptyCreateTourney) {
    btnEmptyCreateTourney.addEventListener("click", openCreateTournamentWizard);
  }

  const createTourneyCloseBtn = document.getElementById("createTourneyCloseBtn");
  if (createTourneyCloseBtn) {
    createTourneyCloseBtn.addEventListener("click", () => {
      const modal = document.getElementById("createTournamentModal");
      if (modal) modal.style.display = "none";
    });
  }

  // Wizard Step Navigation
  const btnWizardNextTo2 = document.getElementById("btnWizardNextTo2");
  if (btnWizardNextTo2) {
    btnWizardNextTo2.addEventListener("click", () => {
      const nameInput = document.getElementById("inputTourneyName");
      if (nameInput && !nameInput.value.trim()) {
        alert("Please enter a Tournament Name.");
        nameInput.focus();
        return;
      }
      setWizardStepPane(2);
    });
  }

  const btnWizardBackTo1 = document.getElementById("btnWizardBackTo1");
  if (btnWizardBackTo1) {
    btnWizardBackTo1.addEventListener("click", () => setWizardStepPane(1));
  }

  const btnWizardNextTo3 = document.getElementById("btnWizardNextTo3");
  if (btnWizardNextTo3) {
    btnWizardNextTo3.addEventListener("click", () => {
      if (wizardSelectedTeams.length < 2) {
        alert("Please select at least 2 participating teams for the tournament.");
        return;
      }
      setWizardStepPane(3);
    });
  }

  const btnWizardBackTo2 = document.getElementById("btnWizardBackTo2");
  if (btnWizardBackTo2) {
    btnWizardBackTo2.addEventListener("click", () => setWizardStepPane(2));
  }

  // Wizard Team Selection Toggle
  const wizardTeamsContainer = document.getElementById("wizardTeamsListContainer");
  if (wizardTeamsContainer) {
    wizardTeamsContainer.addEventListener("click", (e) => {
      const card = e.target.closest(".w-team-select-card");
      if (!card) return;
      const teamName = card.dataset.teamName;
      if (wizardSelectedTeams.includes(teamName)) {
        wizardSelectedTeams = wizardSelectedTeams.filter(t => t !== teamName);
      } else {
        wizardSelectedTeams.push(teamName);
      }
      const countBadge = document.getElementById("wizardSelectedTeamsCount");
      if (countBadge) countBadge.textContent = wizardSelectedTeams.length;
      renderWizardTeamsSelection();
    });
  }

  // Wizard Logo Picker
  document.querySelectorAll(".tourney-logo-selection-row .icon-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".tourney-logo-selection-row .icon-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const hiddenLogo = document.getElementById("inputTourneySelectedLogo");
      if (hiddenLogo) hiddenLogo.value = chip.dataset.icon || "🏆";
    });
  });

  // Wizard Overs Pills
  document.querySelectorAll(".t-overs-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".t-overs-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const hiddenOvers = document.getElementById("inputTourneyOvers");
      if (hiddenOvers) hiddenOvers.value = chip.dataset.overs || "20";
    });
  });

  // Wizard Venues: Add Ground
  const btnAddGroundRow = document.getElementById("btnAddGroundRow");
  if (btnAddGroundRow) {
    btnAddGroundRow.addEventListener("click", () => {
      const gList = document.getElementById("tourneyGroundsList");
      if (!gList) return;
      const row = document.createElement("div");
      row.className = "venue-input-row";
      row.innerHTML = `
        <input type="text" class="tourney-ground-field" placeholder="Ground Name & City" required>
        <button type="button" class="btn-remove-venue"><i class="fa-solid fa-trash-can"></i></button>
      `;
      gList.appendChild(row);
    });
  }

  // Wizard Venues: Remove Ground
  const tourneyGroundsList = document.getElementById("tourneyGroundsList");
  if (tourneyGroundsList) {
    tourneyGroundsList.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-remove-venue");
      if (btn) {
        const row = btn.closest(".venue-input-row");
        if (row) row.remove();
      }
    });
  }

  // Submit Create Tournament Form
  const createTournamentForm = document.getElementById("createTournamentForm");
  if (createTournamentForm) {
    createTournamentForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("inputTourneyName")?.value?.trim() || "Yuva Championship";
      const logo = document.getElementById("inputTourneySelectedLogo")?.value || "🏆";
      const format = document.getElementById("selectTourneyFormat")?.value || "League + Playoffs";
      const startDate = document.getElementById("inputTourneyStartDate")?.value || "2026-04-01";
      const endDate = document.getElementById("inputTourneyEndDate")?.value || "2026-05-01";
      const overs = parseInt(document.getElementById("inputTourneyOvers")?.value) || 20;

      // Extract grounds
      const groundInputs = document.querySelectorAll(".tourney-ground-field");
      const grounds = [];
      groundInputs.forEach(inp => {
        if (inp.value && inp.value.trim()) grounds.push(inp.value.trim());
      });
      if (grounds.length === 0) grounds.push("Wankhede Stadium, Mumbai");

      const ptsWin = parseInt(document.getElementById("inputRulePtsWin")?.value) || 2;
      const ptsTie = parseInt(document.getElementById("inputRulePtsTie")?.value) || 1;
      const maxOversBowler = parseInt(document.getElementById("inputRuleMaxOversBowler")?.value) || 4;
      const superOver = document.getElementById("checkSuperOverRule")?.checked !== false;

      // Map selected team names to full club objects
      const allClubs = getAvailableClubsList();
      const participatingTeams = wizardSelectedTeams.map(name => {
        const found = allClubs.find(c => c.name === name);
        return found || { id: `team_${Math.random()}`, name: name, logo: "🏏", playerCount: 11, city: "City" };
      });

      // Auto-generate fixtures
      const fixtures = generateTournamentFixtures(format, participatingTeams, grounds, overs, startDate);

      // Create tournament object
      const newTourney = {
        id: `tourney_${Date.now()}`,
        name: name,
        logo: logo,
        format: format,
        status: "UPCOMING",
        startDate: startDate,
        endDate: endDate,
        overs: overs,
        grounds: grounds,
        rules: {
          ptsWin: ptsWin,
          ptsTie: ptsTie,
          maxOversBowler: maxOversBowler,
          superOver: superOver
        },
        teams: participatingTeams,
        groups: format === "Group Stage" ? [
          { id: "A", name: "Group A", teams: participatingTeams.slice(0, Math.ceil(participatingTeams.length / 2)) },
          { id: "B", name: "Group B", teams: participatingTeams.slice(Math.ceil(participatingTeams.length / 2)) }
        ] : [],
        fixtures: fixtures,
        stats: {
          totalRuns: 0,
          totalWickets: 0,
          totalSixes: 0,
          totalFours: 0,
          topBatsmen: [],
          topBowlers: []
        },
        winner: null
      };

      saveTournament(newTourney);

      // Close wizard modal
      const modal = document.getElementById("createTournamentModal");
      if (modal) modal.style.display = "none";

      // Render & Open Tournament Details
      renderTournamentsList();
      openTournamentDetails(newTourney.id);
    });
  }

  // Tournament Card Click (Open Details)
  const tournamentsListContainer = document.getElementById("tournamentsListContainer");
  if (tournamentsListContainer) {
    tournamentsListContainer.addEventListener("click", (e) => {
      const card = e.target.closest(".tournament-card");
      if (card) {
        const id = card.dataset.tourneyId;
        if (id) openTournamentDetails(id);
      }
    });
  }

  // Tournament Details Back Button
  const tourneyDetailBackBtn = document.getElementById("tourneyDetailBackBtn");
  if (tourneyDetailBackBtn) {
    tourneyDetailBackBtn.addEventListener("click", () => {
      openTournamentScreen();
    });
  }

  // Delete Tournament Button
  const btnTourneyDelete = document.getElementById("btnTourneyDelete");
  if (btnTourneyDelete) {
    btnTourneyDelete.addEventListener("click", () => {
      if (!activeTournamentId) return;
      const tourney = getTournamentById(activeTournamentId);
      if (!tourney) return;
      if (confirm(`Are you sure you want to delete "${tourney.name}"?`)) {
        const list = getTournamentsList().filter(t => t.id !== activeTournamentId);
        saveTournamentsList(list);
        openTournamentScreen();
      }
    });
  }

  // Share Tournament Button
  const btnTourneyShare = document.getElementById("btnTourneyShare");
  if (btnTourneyShare) {
    btnTourneyShare.addEventListener("click", () => {
      const tourney = getTournamentById(activeTournamentId);
      if (!tourney) return;
      if (navigator.share) {
        navigator.share({
          title: tourney.name,
          text: `Check out ${tourney.name} live scores, points table and fixtures on Cric Yuva!`,
          url: window.location.href
        }).catch(() => {});
      } else {
        alert(`Link to ${tourney.name} copied to clipboard!`);
      }
    });
  }

  // Tab Switchers in Tournament Details
  document.querySelectorAll(".t-nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const tabKey = tab.dataset.ttab || tab.dataset.tab;
      if (tabKey) switchTournamentTab(tabKey);
    });
  });

  // Overview quick link to points table
  const btnViewFullPointsTable = document.getElementById("btnViewFullPointsTable") || document.getElementById("btnOverviewViewFullTable");
  if (btnViewFullPointsTable) {
    btnViewFullPointsTable.addEventListener("click", () => switchTournamentTab("points"));
  }
  const btnOverviewViewFullTable = document.getElementById("btnOverviewViewFullTable");
  if (btnOverviewViewFullTable && btnOverviewViewFullTable !== btnViewFullPointsTable) {
    btnOverviewViewFullTable.addEventListener("click", () => switchTournamentTab("points"));
  }

  // Overview quick link to fixtures
  const btnViewAllFixtures = document.getElementById("btnViewAllFixtures") || document.getElementById("btnOverviewViewAllFixtures");
  if (btnViewAllFixtures) {
    btnViewAllFixtures.addEventListener("click", () => switchTournamentTab("fixtures"));
  }
  const btnOverviewViewAllFixtures = document.getElementById("btnOverviewViewAllFixtures");
  if (btnOverviewViewAllFixtures && btnOverviewViewAllFixtures !== btnViewAllFixtures) {
    btnOverviewViewAllFixtures.addEventListener("click", () => switchTournamentTab("fixtures"));
  }

  // Search Tournaments in List
  const tourneySearchInput = document.getElementById("tourneySearchInput");
  if (tourneySearchInput) {
    tourneySearchInput.addEventListener("input", (e) => {
      activeTourneySearchQuery = e.target.value;
      renderTournamentsList();
    });
  }

  // Filter Tournaments by Status
  document.querySelectorAll(".tourney-filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".tourney-filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeTourneyFilterStatus = chip.dataset.status || "all";
      renderTournamentsList();
    });
  });

  // Filter Tournaments by Format
  const tourneyFormatFilter = document.getElementById("tourneyFormatFilter");
  if (tourneyFormatFilter) {
    tourneyFormatFilter.addEventListener("change", (e) => {
      activeTourneyFilterFormat = e.target.value;
      renderTournamentsList();
    });
  }

  // Fixtures Filter Chips
  document.querySelectorAll(".fixtures-filter-bar .tourney-filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".fixtures-filter-bar .tourney-filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeTourneyFixtureFilter = chip.dataset.fixtureStatus || "all";
      const tourney = getTournamentById(activeTournamentId);
      if (tourney) renderFixturesTab(tourney);
    });
  });

  // Group Tabs in Points Table
  const pointsGroupTabs = document.getElementById("tPointsGroupTabsRow") || document.getElementById("tPointsGroupTabs");
  if (pointsGroupTabs) {
    pointsGroupTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".p-group-tab");
      if (!tab) return;
      activeTourneyGroupTab = tab.dataset.ptgroup || tab.dataset.group || "all";
      const tourney = getTournamentById(activeTournamentId);
      if (tourney) renderPointsTableTab(tourney);
    });
  }

  // Stats Category Selector
  document.querySelectorAll(".ts-cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".ts-cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeTourneyStatsCategory = btn.dataset.category || "batting";
      const tourney = getTournamentById(activeTournamentId);
      if (tourney) renderStatsTab(tourney);
    });
  });

  // Fixture Action: Start Match
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-start-match, .btn-start-spotlight-match");
    if (!btn) return;
    const fId = btn.dataset.fixtureId;
    const tourney = getTournamentById(activeTournamentId);
    if (!tourney) return;

    const fixture = (tourney.fixtures || []).find(f => f.id === fId);
    if (!fixture) return;

    // Open Start Match Setup with Pre-filled Tournament Details!
    openStartMatchSetup({
      teamA: fixture.teamA,
      teamB: fixture.teamB,
      tournament: tourney.name,
      overs: tourney.overs || 20,
      ground: fixture.ground,
      fixtureId: fixture.id,
      tourneyId: tourney.id,
      date: fixture.date,
      time: fixture.time
    });
  });

  // Fixture Action: View Scorecard
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-view-scorecard");
    if (!btn) return;
    renderMatchHistoryScreen();
    showScreen("screen9");
  });

  // Fixture Action: Edit Fixture Schedule
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-edit-fixture");
    if (!btn) return;
    const fId = btn.dataset.fixtureId;
    const tourney = getTournamentById(activeTournamentId);
    if (!tourney) return;

    const fixture = (tourney.fixtures || []).find(f => f.id === fId);
    if (!fixture) return;

    const modal = document.getElementById("editFixtureModal");
    const idField = document.getElementById("editFixtureId");
    const tourneyIdField = document.getElementById("editFixtureTourneyId");
    const matchupText = document.getElementById("editFixtureMatchupText");
    const dateField = document.getElementById("editFixtureDate");
    const timeField = document.getElementById("editFixtureTime");
    const groundField = document.getElementById("editFixtureGround");

    if (idField) idField.value = fixture.id;
    if (tourneyIdField) tourneyIdField.value = tourney.id;
    if (matchupText) matchupText.textContent = `${fixture.teamA} vs ${fixture.teamB}`;
    if (dateField) dateField.value = fixture.date || "";
    if (timeField) timeField.value = fixture.time || "19:30";
    if (groundField) groundField.value = fixture.ground || "";

    if (modal) modal.style.display = "flex";
  });

  // Edit Fixture Form Submit
  const editFixtureForm = document.getElementById("editFixtureForm");
  if (editFixtureForm) {
    editFixtureForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fId = document.getElementById("editFixtureId")?.value;
      const tId = document.getElementById("editFixtureTourneyId")?.value;
      const date = document.getElementById("editFixtureDate")?.value;
      const time = document.getElementById("editFixtureTime")?.value;
      const ground = document.getElementById("editFixtureGround")?.value;

      const tourney = getTournamentById(tId);
      if (tourney && tourney.fixtures) {
        const fixture = tourney.fixtures.find(f => f.id === fId);
        if (fixture) {
          fixture.date = date;
          fixture.time = time;
          fixture.ground = ground;
          saveTournament(tourney);
          renderFixturesTab(tourney);
        }
      }

      const modal = document.getElementById("editFixtureModal");
      if (modal) modal.style.display = "none";
    });
  }

  const editFixtureCloseBtn = document.getElementById("editFixtureCloseBtn");
  if (editFixtureCloseBtn) {
    editFixtureCloseBtn.addEventListener("click", () => {
      const modal = document.getElementById("editFixtureModal");
      if (modal) modal.style.display = "none";
    });
  }

  // Add Team to Tournament Modal
  const btnAddTeamToTourney = document.getElementById("btnAddTeamToTourney") || document.getElementById("btnAddTeamToTourneyBtn");
  if (btnAddTeamToTourney) {
    btnAddTeamToTourney.addEventListener("click", () => {
      const tourney = getTournamentById(activeTournamentId);
      if (!tourney) return;

      const allClubs = getAvailableClubsList();
      const currentNames = (tourney.teams || []).map(t => t.name);
      const availableToAdd = allClubs.filter(c => !currentNames.includes(c.name));

      const selectEl = document.getElementById("selectAddTourneyTeam");
      if (selectEl) {
        if (availableToAdd.length === 0) {
          selectEl.innerHTML = `<option value="">All clubs already participating</option>`;
        } else {
          selectEl.innerHTML = availableToAdd.map(c => `<option value="${c.name}">${c.logo || '🏏'} ${c.name} (${c.city})</option>`).join("");
        }
      }

      const modal = document.getElementById("addTeamToTourneyModal");
      if (modal) modal.style.display = "flex";
    });
  }

  const addTeamToTourneyCloseBtn = document.getElementById("addTeamToTourneyCloseBtn");
  if (addTeamToTourneyCloseBtn) {
    addTeamToTourneyCloseBtn.addEventListener("click", () => {
      const modal = document.getElementById("addTeamToTourneyModal");
      if (modal) modal.style.display = "none";
    });
  }

  const addTeamToTourneyForm = document.getElementById("addTeamToTourneyForm");
  if (addTeamToTourneyForm) {
    addTeamToTourneyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const selName = document.getElementById("selectAddTourneyTeam")?.value;
      if (!selName) return;

      const tourney = getTournamentById(activeTournamentId);
      if (!tourney) return;

      const allClubs = getAvailableClubsList();
      const clubObj = allClubs.find(c => c.name === selName) || { id: `tm_${Date.now()}`, name: selName, logo: "🏏", playerCount: 11 };

      if (!tourney.teams) tourney.teams = [];
      tourney.teams.push(clubObj);

      saveTournament(tourney);
      renderTeamsTab(tourney);
      renderPointsTableTab(tourney);
      showToast(`${clubObj.name} added to tournament`);

      const modal = document.getElementById("addTeamToTourneyModal");
      if (modal) modal.style.display = "none";
    });
  }

  // Remove Team from Tournament (when UPCOMING)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-remove-tourney-team");
    if (!btn) return;
    const teamName = btn.dataset.teamName;
    const tourney = getTournamentById(activeTournamentId);
    if (!tourney) return;

    if (confirm(`Remove "${teamName}" from ${tourney.name}?`)) {
      tourney.teams = (tourney.teams || []).filter(t => t.name !== teamName);
      // Also remove from any assigned group
      if (tourney.groups && Array.isArray(tourney.groups)) {
        tourney.groups.forEach(g => {
          if (g.teams) {
            g.teams = g.teams.filter(tm => (typeof tm === "string" ? tm : tm.name) !== teamName);
          }
        });
      }
      saveTournament(tourney);
      renderTeamsTab(tourney);
      renderPointsTableTab(tourney);
      showToast(`${teamName} removed from tournament`);
    }
  });

  // ==========================================
  // GROUP MANAGEMENT EVENT LISTENERS
  // ==========================================

  // 1. Create Group Button
  const btnCreateTourneyGroup = document.getElementById("btnCreateTourneyGroup");
  if (btnCreateTourneyGroup) {
    btnCreateTourneyGroup.addEventListener("click", () => {
      const tourney = getTournamentById(activeTournamentId);
      if (!tourney) return;

      const groups = tourney.groups || [];
      const editIdField = document.getElementById("inputEditGroupId");
      const nameField = document.getElementById("inputGroupNameField");
      const titleEl = document.getElementById("groupModalTitleText");

      if (editIdField) editIdField.value = "";
      
      // Auto-suggest next group name (e.g. Group A, Group B, Group C)
      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      let suggested = "Group A";
      for (let i = 0; i < alphabet.length; i++) {
        const candidate = `Group ${alphabet[i]}`;
        if (!groups.some(g => g.name.toLowerCase() === candidate.toLowerCase())) {
          suggested = candidate;
          break;
        }
      }

      if (nameField) nameField.value = suggested;
      if (titleEl) titleEl.textContent = "Create Group";

      const modal = document.getElementById("groupManageModal");
      if (modal) modal.style.display = "flex";
      setTimeout(() => { if (nameField) nameField.focus(); }, 100);
    });
  }

  // 2. Edit Group Button (Delegated)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-edit-group");
    if (!btn) return;
    const gId = btn.dataset.groupId;
    const tourney = getTournamentById(activeTournamentId);
    if (!tourney || !tourney.groups) return;

    const group = tourney.groups.find(g => g.id === gId);
    if (!group) return;

    const editIdField = document.getElementById("inputEditGroupId");
    const nameField = document.getElementById("inputGroupNameField");
    const titleEl = document.getElementById("groupModalTitleText");

    if (editIdField) editIdField.value = group.id;
    if (nameField) nameField.value = group.name;
    if (titleEl) titleEl.textContent = `Edit ${group.name}`;

    const modal = document.getElementById("groupManageModal");
    if (modal) modal.style.display = "flex";
  });

  // 3. Save / Submit Group (Create or Edit)
  const groupManageForm = document.getElementById("groupManageForm");
  if (groupManageForm) {
    groupManageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const tourney = getTournamentById(activeTournamentId);
      if (!tourney) return;

      const editId = document.getElementById("inputEditGroupId")?.value?.trim();
      const groupName = document.getElementById("inputGroupNameField")?.value?.trim();

      if (!groupName) {
        showToast("Please enter a group name");
        return;
      }

      if (!tourney.groups) tourney.groups = [];

      // Check for duplicate group names
      const isDuplicate = tourney.groups.some(g => g.name.toLowerCase() === groupName.toLowerCase() && g.id !== editId);
      if (isDuplicate) {
        showToast(`A group named "${groupName}" already exists!`);
        return;
      }

      if (editId) {
        // Edit existing group
        const grp = tourney.groups.find(g => g.id === editId);
        if (grp) {
          grp.name = groupName;
          showToast(`Group renamed to "${groupName}"`);
        }
      } else {
        // Create new group
        const newGroupObj = {
          id: `grp_${Date.now()}`,
          name: groupName,
          teams: []
        };
        tourney.groups.push(newGroupObj);
        showToast(`Group "${groupName}" created successfully`);
      }

      saveTournament(tourney);
      renderTeamsTab(tourney);
      renderPointsTableTab(tourney);

      const modal = document.getElementById("groupManageModal");
      if (modal) modal.style.display = "none";
    });
  }

  const groupManageModalCloseBtn = document.getElementById("groupManageModalCloseBtn");
  if (groupManageModalCloseBtn) {
    groupManageModalCloseBtn.addEventListener("click", () => {
      const modal = document.getElementById("groupManageModal");
      if (modal) modal.style.display = "none";
    });
  }

  // 4. Delete Group Flow
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-delete-group");
    if (!btn) return;
    const gId = btn.dataset.groupId;
    const tourney = getTournamentById(activeTournamentId);
    if (!tourney || !tourney.groups) return;

    const group = tourney.groups.find(g => g.id === gId);
    if (!group) return;

    const targetField = document.getElementById("inputDeleteTargetGroupId");
    const titleEl = document.getElementById("deleteGroupConfirmTitle");
    const msgEl = document.getElementById("deleteGroupConfirmMessage");

    if (targetField) targetField.value = group.id;
    if (titleEl) titleEl.textContent = `Delete ${group.name}?`;
    if (msgEl) msgEl.textContent = `Are you sure you want to delete ${group.name}? All ${(group.teams || []).length} assigned teams will be safely preserved in the tournament and unassigned from this group.`;

    const modal = document.getElementById("deleteGroupConfirmModal");
    if (modal) modal.style.display = "flex";
  });

  const btnConfirmDeleteGroupAction = document.getElementById("btnConfirmDeleteGroupAction");
  if (btnConfirmDeleteGroupAction) {
    btnConfirmDeleteGroupAction.addEventListener("click", () => {
      const gId = document.getElementById("inputDeleteTargetGroupId")?.value;
      const tourney = getTournamentById(activeTournamentId);
      if (!tourney || !tourney.groups) return;

      const group = tourney.groups.find(g => g.id === gId);
      const gName = group ? group.name : "Group";

      tourney.groups = tourney.groups.filter(g => g.id !== gId);

      if (activeTourneyGroupTab === gId) {
        activeTourneyGroupTab = "all";
      }

      saveTournament(tourney);
      renderTeamsTab(tourney);
      renderPointsTableTab(tourney);
      showToast(`${gName} deleted safely`);

      const modal = document.getElementById("deleteGroupConfirmModal");
      if (modal) modal.style.display = "none";
    });
  }

  const btnCancelDeleteGroupAction = document.getElementById("btnCancelDeleteGroupAction");
  if (btnCancelDeleteGroupAction) {
    btnCancelDeleteGroupAction.addEventListener("click", () => {
      const modal = document.getElementById("deleteGroupConfirmModal");
      if (modal) modal.style.display = "none";
    });
  }

  const deleteGroupConfirmCloseBtn = document.getElementById("deleteGroupConfirmCloseBtn");
  if (deleteGroupConfirmCloseBtn) {
    deleteGroupConfirmCloseBtn.addEventListener("click", () => {
      const modal = document.getElementById("deleteGroupConfirmModal");
      if (modal) modal.style.display = "none";
    });
  }

  // 5. Add / Assign Team to Group
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-add-team-to-group");
    if (!btn) return;
    const gId = btn.dataset.groupId;
    const tourney = getTournamentById(activeTournamentId);
    if (!tourney || !tourney.groups) return;

    const group = tourney.groups.find(g => g.id === gId);
    if (!group) return;

    const targetField = document.getElementById("inputAssignTargetGroupId");
    const nameEl = document.getElementById("assignGroupModalTargetName");
    const selectEl = document.getElementById("selectAssignTeamToGroup");

    if (targetField) targetField.value = group.id;
    if (nameEl) nameEl.textContent = group.name;

    if (selectEl) {
      const tourneyTeams = tourney.teams || [];
      const currentGrpTeamNames = (group.teams || []).map(t => typeof t === "string" ? t : t.name);

      // Filter available teams: exclude ones already in this group
      const available = tourneyTeams.filter(t => !currentGrpTeamNames.includes(t.name));

      if (available.length === 0) {
        selectEl.innerHTML = `<option value="">All registered tournament teams are already in this group</option>`;
      } else {
        selectEl.innerHTML = available.map(t => {
          const otherGrp = getTeamAssignedGroup(tourney, t.name);
          const grpNote = otherGrp ? ` (Currently in ${otherGrp.name})` : " (Unassigned)";
          return `<option value="${t.name}">${t.logo || '🏏'} ${t.name}${grpNote}</option>`;
        }).join("");
      }
    }

    const modal = document.getElementById("assignTeamToGroupModal");
    if (modal) modal.style.display = "flex";
  });

  const assignTeamToGroupForm = document.getElementById("assignTeamToGroupForm");
  if (assignTeamToGroupForm) {
    assignTeamToGroupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const gId = document.getElementById("inputAssignTargetGroupId")?.value;
      const teamName = document.getElementById("selectAssignTeamToGroup")?.value;
      if (!gId || !teamName) return;

      const tourney = getTournamentById(activeTournamentId);
      if (!tourney || !tourney.groups) return;

      const targetGroup = tourney.groups.find(g => g.id === gId);
      if (!targetGroup) return;

      // Find full team object
      const teamObj = (tourney.teams || []).find(t => t.name === teamName) || { name: teamName, logo: "🏏", playerCount: 11 };

      // Validation: Check if already in target group
      if (!targetGroup.teams) targetGroup.teams = [];
      const alreadyInTarget = targetGroup.teams.some(t => (typeof t === "string" ? t : t.name) === teamName);
      if (alreadyInTarget) {
        showToast(`${teamName} is already in ${targetGroup.name}`);
        return;
      }

      // Remove from any other group if currently assigned
      tourney.groups.forEach(g => {
        if (g.teams) {
          g.teams = g.teams.filter(t => (typeof t === "string" ? t : t.name) !== teamName);
        }
      });

      // Add to target group
      targetGroup.teams.push(teamObj);

      saveTournament(tourney);
      renderTeamsTab(tourney);
      renderPointsTableTab(tourney);
      showToast(`${teamName} added to ${targetGroup.name}`);

      const modal = document.getElementById("assignTeamToGroupModal");
      if (modal) modal.style.display = "none";
    });
  }

  const assignTeamToGroupCloseBtn = document.getElementById("assignTeamToGroupCloseBtn");
  if (assignTeamToGroupCloseBtn) {
    assignTeamToGroupCloseBtn.addEventListener("click", () => {
      const modal = document.getElementById("assignTeamToGroupModal");
      if (modal) modal.style.display = "none";
    });
  }

  // 6. Remove Team from Group
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-remove-team-from-group");
    if (!btn) return;
    const teamName = btn.dataset.teamName;
    const gId = btn.dataset.groupId;

    const tourney = getTournamentById(activeTournamentId);
    if (!tourney || !tourney.groups) return;

    const group = tourney.groups.find(g => g.id === gId);
    if (!group) return;

    group.teams = (group.teams || []).filter(t => (typeof t === "string" ? t : t.name) !== teamName);

    saveTournament(tourney);
    renderTeamsTab(tourney);
    renderPointsTableTab(tourney);
    showToast(`${teamName} removed from ${group.name}`);
  });

  // 7. Move Team to Another Group
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-move-team-group");
    if (!btn) return;
    const teamName = btn.dataset.teamName;
    const gId = btn.dataset.groupId;

    const tourney = getTournamentById(activeTournamentId);
    if (!tourney || !tourney.groups) return;

    const currentGroup = tourney.groups.find(g => g.id === gId);
    const otherGroups = tourney.groups.filter(g => g.id !== gId);

    if (otherGroups.length === 0) {
      showToast("No other group exists. Create another group first to move this team.");
      return;
    }

    const teamField = document.getElementById("inputMoveTeamName");
    const currGroupField = document.getElementById("inputMoveCurrentGroupId");
    const summaryEl = document.getElementById("moveTeamInfoSummary");
    const selectEl = document.getElementById("selectMoveTargetGroupId");

    if (teamField) teamField.value = teamName;
    if (currGroupField) currGroupField.value = gId;
    if (summaryEl) summaryEl.innerHTML = `Moving <span class="text-orange">${teamName}</span> from <span style="color:#ffffff;">${currentGroup ? currentGroup.name : 'Group'}</span>`;

    if (selectEl) {
      selectEl.innerHTML = otherGroups.map(g => `<option value="${g.id}">${g.name} (${(g.teams || []).length} Teams)</option>`).join("");
    }

    const modal = document.getElementById("moveTeamGroupModal");
    if (modal) modal.style.display = "flex";
  });

  const moveTeamGroupForm = document.getElementById("moveTeamGroupForm");
  if (moveTeamGroupForm) {
    moveTeamGroupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const teamName = document.getElementById("inputMoveTeamName")?.value;
      const srcGroupId = document.getElementById("inputMoveCurrentGroupId")?.value;
      const targetGroupId = document.getElementById("selectMoveTargetGroupId")?.value;

      if (!teamName || !targetGroupId) return;

      const tourney = getTournamentById(activeTournamentId);
      if (!tourney || !tourney.groups) return;

      const srcGroup = tourney.groups.find(g => g.id === srcGroupId);
      const destGroup = tourney.groups.find(g => g.id === targetGroupId);

      if (!destGroup) return;

      // Find team object
      let teamObj = null;
      if (srcGroup && srcGroup.teams) {
        teamObj = srcGroup.teams.find(t => (typeof t === "string" ? t : t.name) === teamName);
        srcGroup.teams = srcGroup.teams.filter(t => (typeof t === "string" ? t : t.name) !== teamName);
      }
      if (!teamObj) {
        teamObj = (tourney.teams || []).find(t => t.name === teamName) || { name: teamName, logo: "🏏", playerCount: 11 };
      }

      if (!destGroup.teams) destGroup.teams = [];
      // Validation check
      if (!destGroup.teams.some(t => (typeof t === "string" ? t : t.name) === teamName)) {
        destGroup.teams.push(teamObj);
      }

      saveTournament(tourney);
      renderTeamsTab(tourney);
      renderPointsTableTab(tourney);
      showToast(`${teamName} moved to ${destGroup.name}`);

      const modal = document.getElementById("moveTeamGroupModal");
      if (modal) modal.style.display = "none";
    });
  }

  const moveTeamGroupCloseBtn = document.getElementById("moveTeamGroupCloseBtn");
  if (moveTeamGroupCloseBtn) {
    moveTeamGroupCloseBtn.addEventListener("click", () => {
      const modal = document.getElementById("moveTeamGroupModal");
      if (modal) modal.style.display = "none";
    });
  }

  // Bottom Navigation Bar on Screen 11
  const navHomeFromTourney = document.getElementById("navHomeFromTourney");
  if (navHomeFromTourney) {
    navHomeFromTourney.addEventListener("click", () => showScreen("screen5"));
  }

  const navMatchesFromTourney = document.getElementById("navMatchesFromTourney");
  if (navMatchesFromTourney) {
    navMatchesFromTourney.addEventListener("click", () => {
      renderMatchHistoryScreen();
      showScreen("screen9");
    });
  }

  const centerPlusBtnTourney = document.getElementById("centerPlusBtnTourney");
  if (centerPlusBtnTourney) {
    centerPlusBtnTourney.addEventListener("click", () => {
      openStartMatchSetup();
    });
  }

  const navStatsFromTourney = document.getElementById("navStatsFromTourney");
  if (navStatsFromTourney) {
    navStatsFromTourney.addEventListener("click", () => {
      renderPlayerStatsScreen();
      showScreen("screen10");
    });
  }

  const navMenuFromTourney = document.getElementById("navMenuFromTourney");
  if (navMenuFromTourney) {
    navMenuFromTourney.addEventListener("click", openMenuDrawer);
  }

  // Global window functions for inter-module accessibility
  window.openTournamentScreen = openTournamentScreen;
  window.openTournamentDetails = openTournamentDetails;
  window.openCreateTournamentWizard = openCreateTournamentWizard;

  // Initialize tournaments on startup
  getTournamentsList();

});


