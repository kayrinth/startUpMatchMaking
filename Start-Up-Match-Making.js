function splitJobCharacters(str) {
  let result = [];
  let temp = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "-" || str[i] === ",") {
      result.push(temp);
      temp = "";
    } else {
      temp += str[i];
    }
  }
  result.push(temp);
  return result;
}

console.log(splitJobCharacters("idaz-sfmutvi,anggara-sfutqji,dear-sfldbi"));
console.log("================================");

function reverseJobCharacters(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 1) {
      let temp = "";
      for (let j = arr[i].length - 1; j >= 0; j--) {
        temp += arr[i][j];
      }
      result.push(temp);
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log(
  reverseJobCharacters([
    "idaz",
    "sfmutvi",
    "anggara",
    "sfutqji",
    "dear",
    "sfldbi",
  ])
);
console.log("================================");

function decryptJobCharacters(arr) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  let results = [];

  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 0) {
      results.push(arr[i]);
    } else {
      let temp = "";
      for (let j = 0; j < arr[i].length; j++) {
        let found = false;
        const char = arr[i][j];
        for (let k = 0; k < alphabet.length; k++) {
          if (char === alphabet[k]) {
            const prev = k === 0 ? alphabet.length - 1 : k - 1;
            temp += alphabet[prev];
            found = true;
            break;
          }
        }
        if (!found) {
          temp += char;
        }
      }

      results.push(temp);
    }
  }

  return results;
}

console.log(
  decryptJobCharacters([
    "idaz",
    "ivtumfs",
    "anggara",
    "ijqtufs",
    "dear",
    "ibdlfs",
  ])
);
console.log("================================");

function makingDreamTeam(arr) {
  let result = [];

  if (arr.length % 2 === 1) {
    console.log("jumlah index harus genap");
  } else {
    for (let i = 0; i < arr.length; i += 2) {
      let temp = [];
      temp.push(arr[i]);
      temp.push(arr[i + 1]);
      result.push(temp);
    }
  }
  return result;
}

console.log(
  makingDreamTeam(["idaz", "hustler", "anggara", "hipster", "dear", "hacker"])
);
console.log("================================");

function startUpMatchMaking(str) {
  const splitJobs = splitJobCharacters(str);
  const reversedJobs = reverseJobCharacters(splitJobs);
  const decryptedJobs = decryptJobCharacters(reversedJobs);
  const dreamTeam = makingDreamTeam(decryptedJobs);

  if (dreamTeam.length < 3) {
    return "Minimum 3 members in the team";
  }

  let hustler = false;
  let hipster = false;
  let hacker = false;

  for (let i = 0; i < dreamTeam.length; i++) {
    const role = dreamTeam[i][1];

    if (role === "hacker") hacker = true;
    if (role === "hustler") hustler = true;
    if (role === "hipster") hipster = true;
  }

  if (hacker && hustler && hipster) {
    return "Match your dream Start-up team";
  } else {
    return "The job composition in the team is not suitable";
  }
}

console.log(startUpMatchMaking("idaz-sfmutvi,anggara-sfutqji,fika-sfldbi"));

console.log("================================");
// Match your Dream Start-Up Team
console.log(
  startUpMatchMaking(
    "eko-sfldbi,fajrin-sfmutvi,abdullah-sfutqji,anggara-sfutqji"
  )
);
console.log("================================");

// Match your Dream Start-Up Team
console.log(
  startUpMatchMaking(
    "abdullah-sfldbi,fajrin-sfmutvi,samir-sfldbi,eko-sfmutvi,basil-sfmutvi"
  )
);
console.log("================================");

// The job composition in the team is not suitable
console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji,eko-sfmutvi"));
console.log("================================");

// The job composition in the team is not suitable
console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji"));
// Minimum 3 members in the team
