chrome.runtime.onInstalled.addListener(()=>{
    chrome.action.setBadgeText({
        text:"OFF",
    });
}); //on installation/reloading extension or opening chrome it runs sets the badge text to off by default

const extensions='https://developer.chrome.com/docs/extensions';
const webstore = 'https://developer.chrome.com/docs/webstore';

//when the badge is clicked then we have to toggle the badge text and inject the css if it is changed from off to on
//otherwise remvove that css

chrome.action.onClicked.addListener(async (tab)=>{
    if(tab.url.startsWith(extensions)||tab.url.startsWith(webstore)){
        //check the badge text and toggle it then set it back in the badge text
        const prevState=await chrome.action.getBadgeText({tabId:tab.id});
        const nextState=prevState==='ON'?'OFF':'ON';
        await chrome.action.setBadgeText({
            text:nextState,
            tabId:tab.id
        });
        //now inject the css if nextstate is on and remove the css if nextstate is off
        if(nextState==='ON'){
            await chrome.scripting.insertCSS({
                files:["focus-mode.css"],
                target:{tabId:tab.id},
            });
        }
        else if(nextState==='OFF'){
            await chrome.scripting.removeCSS({
                files:["focus-mode.css"],
                target:{tabId:tab.id},
            });
        }
    }
})

