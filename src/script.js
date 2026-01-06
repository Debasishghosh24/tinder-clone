const matchesTab = document.getElementById("matchesTab");
const messageTab = document.getElementById("messageTab");
const matchesContent = document.getElementById("matchesContent");
const messageContent = document.getElementById("messageContent");
      
      matchesTab.addEventListener("click", () => {
      matchesContent.classList.remove("hidden");
      messageContent.classList.add("hidden");

      matchesTab.classList.add("text-white", "border-pink-500");
      matchesTab.classList.remove("text-gray-400");

      messageTab.classList.remove("text-white", "border-pink-500");
      messageTab.classList.add("text-gray-400");
    });

    messageTab.addEventListener("click", () => {
      messageContent.classList.remove("hidden");
      matchesContent.classList.add("hidden");

      messageTab.classList.add("text-white", "border-pink-500");
      messageTab.classList.remove("text-gray-400");

      matchesTab.classList.remove("text-white", "border-pink-500");
      matchesTab.classList.add("text-gray-400");
    });