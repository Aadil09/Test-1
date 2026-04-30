function renderUserProfile(userInput, userScript, sourceData) {
    const element = document.getElementById('user-profile');
    
    // 11. XSS: Unsafe innerHTML Assignment
    element.innerHTML = userInput;
    console.log("a")
    
    // 12. XSS: eval() Usage
    eval(userScript);
    
    // 13. Insecure Deserialization: Prototype Pollution via __proto__
    const target = {};
    for (let key in sourceData) {
        target[key].__proto__ = sourceData[key];
    }
}
