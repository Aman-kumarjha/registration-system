const { Builder, By, Key, until } = require("selenium-webdriver");

(async function registrationTest() {
    let driver = await new Builder().forBrowser("chrome").build();

    try {
        // 🔹 Launch app
        await driver.get("file:///C:/Users/aman%20kumar/Desktop/registration-system/index.html");
        await driver.manage().window().maximize();

        // Print URL & Title
        console.log("URL:", await driver.getCurrentUrl());
        console.log("Title:", await driver.getTitle());

        // ================= NEGATIVE TEST =================
        await driver.findElement(By.id("firstName")).sendKeys("Aman");
        // lastName skipped
        await driver.findElement(By.id("email")).sendKeys("aman@gmail.com");
        await driver.findElement(By.id("phone")).sendKeys("9999999999");
        await driver.findElement(By.id("password")).sendKeys("Test123");
        await driver.findElement(By.id("confirmPassword")).sendKeys("Test123");
        await driver.findElement(By.id("terms")).click();

        await driver.sleep(2000);
        await driver.findElement(By.id("submitBtn")).click();
        await driver.sleep(2000);

        console.log("Negative test executed");

        // ================= POSITIVE TEST =================
        await driver.navigate().refresh();
        await driver.sleep(2000);

        await driver.findElement(By.id("firstName")).sendKeys("Aman");
        await driver.findElement(By.id("lastName")).sendKeys("Jha");
        await driver.findElement(By.id("email")).sendKeys("aman@gmail.com");
        await driver.findElement(By.id("phone")).sendKeys("9999999999");
        await driver.findElement(By.id("password")).sendKeys("Test123");
        await driver.findElement(By.id("confirmPassword")).sendKeys("Test123");
        await driver.findElement(By.id("terms")).click();

        await driver.sleep(2000);
        await driver.findElement(By.id("submitBtn")).click();
        await driver.sleep(2000);

        const successMsg = await driver.findElement(By.id("formMessage")).getText();
        console.log("Success Message:", successMsg);

    } finally {
        await driver.quit();
    }
})();
