'use strict';

var typeTimeInterval = null;
var lastTypedValue = '';
var countScroll = 0;
language = null;
type = 1;
userType = '';
selectedChapterName = '';
initialParaUniData = [];
var chapterEight = 'सीखने हेतु अध्याय 8';
var krutiSpecialChpt = ['Chapter 1', 'Chapter 2', 'Chapter 4', 'Chapter 5', 'Chapter 6', 'Chapter 8(A)', 'Chapter 9(A)'];
$(document).ready(function () {
    var langUrl = window.location.href.split(/[/]+/).pop(); //window.location.href.split('/')[split.length - 1];
    $('#EnglishContent').css('display', 'none');
    $('#MangalContent').css('display', 'none');
    $('#KrutiDevContent').css('display', 'none');
    if (langUrl == 'EnglishTyping') {
        language = 'English';
        $('#EnglishContent').css('display', 'block');
    } else if (langUrl == 'HindiMangalTyping') {
        language = 'Hindi (Mangal Font)';
        $('#MangalContent').css('display', 'block');
    } else if (langUrl == 'HindiKrutiDevTyping') {
        language = 'Hindi (Kruti dev Font)';
        $('#KrutiDevContent').css('display', 'block');
        $('#ContentPlaceHolder1_txtParaGraph').addClass('hindiFont');
    }
    $('#ContentPlaceHolder1_Button3').prop('disabled', true);
    // $('#btnCheckResult').prop('disabled', true);
    $('#btnCheckResult').css('display', 'none');
    // $('#ddlLanguage').prop('selectedIndex', 1);
    onLanguageSelect(language, false);
});

function onLanguageSelect(lang) {
    correctTypedChar = '';
    countScroll = 0;
    $("#uiChapter").empty();
    $('#ContentPlaceHolder1_txtTyping').prop('disabled', true);
    $('#ContentPlaceHolder1_txtTyping1').prop('disabled', true);

    $('#userName').css('display', 'inline');
    $('#ContentPlaceHolder1_Button3').css('display', 'inline');

    $('#ContentPlaceHolder1_txtParaGraph').html('');
    language = lang;
    if (lang) {
        if (lang == 'English') {
            $('#ContentPlaceHolder1_txtTyping').css('display', 'block');
            $('#ContentPlaceHolder1_txtTyping1').css('display', 'none');
            $('#ContentPlaceHolder1_txtTyping').removeClass();
            $('#ContentPlaceHolder1_txtTyping').prop('placeholder', 'Please type highlighted word here...');
            $('#animationEditor').css('display', 'block');
            $('#animationEditorHindiMangal').css('display', 'none');
            $('#animationEditorHindiKruti').css('display', 'none');
        } else if (lang == 'Hindi (Mangal Font)') {
            $('#ContentPlaceHolder1_txtTyping').css('display', 'none');
            $('#ContentPlaceHolder1_txtTyping1').css('display', 'block');
            $('#ContentPlaceHolder1_txtTyping1').prop('placeholder', 'हाईलाइट किया हुआ शब्द टाइप करें ... ');
            $('#animationEditor').css('display', 'none');
            $('#animationEditorHindiMangal').css('display', 'block');
            $('#animationEditorHindiKruti').css('display', 'none');
        } else {
            $('#ContentPlaceHolder1_txtTyping').css('display', 'block');
            $('#ContentPlaceHolder1_txtTyping1').css('display', 'none');
            $('#ContentPlaceHolder1_txtTyping').addClass('hindiFont');
            $('#ContentPlaceHolder1_txtTyping').prop('placeholder', 'gkbZykbV fd;k gqvk kCn Vkbi djsa --- ');
            $('#animationEditor').css('display', 'none');
            $('#animationEditorHindiMangal').css('display', 'none');
            $('#animationEditorHindiKruti').css('display', 'block');
        }
    }

    typeClicked(type);
}
function onTimeSelect() {
    // var language = $("#ddlTime option:selected").val();
    if (language != -1) {
        $('#ddlTime').css('border', '1px solid gray');
        return false;
    }
}
function bindChapter(index, event, chapterName) {
    typedChars = '';
    correctTypedChar = '';
    selectedChapterName = chapterName;
    if (type == 2 && 'Hindi (Kruti dev Font)' == language) {
        initialParaUniData = jsonObj[index].ChapterUnicode && jsonObj[index].ChapterUnicode.split(' ');
    }

    $('#ContentPlaceHolder1_txtParaGraph').scrollLeft(0);
    $('#ContentPlaceHolder1_txtParaGraph').scrollTop(0);
    countScroll = 0;
    nextCorrectTypedChar = '';
    initializeButtonAndHands();
    isChapterSeleted = true;
    $('#resultTbl').css('display', 'none');
    $('#uiChapter  li a').css('color', '#ffffff');
    $('#uiChapter li').css('background', '#232323');
    $('#uiChapter li').css('padding', '5px !important');
    $('#uiChapter #' + event.currentTarget.id).css('background', 'brown');
    $('#uiChapter #' + event.currentTarget.id + ' a').css('color', '#ffffff');
    var paraElm = $('#ContentPlaceHolder1_txtParaGraph');
    paraElm.text(jsonObj[index].Chapter);
    $('#ContentPlaceHolder1_txtTyping').prop('disabled', true);
    $('#ContentPlaceHolder1_txtTyping1').prop('disabled', true);

    $('#ContentPlaceHolder1_txtTyping').val('');
    $('#ContentPlaceHolder1_txtTyping1').val('');
    $('#btnCheckResult').css('display', 'none');
    if (typeTimeInterval) {
        clearInterval(typeTimeInterval);
    }
    document.getElementById("demo").innerHTML = '';
    initializationForAnimationTyping();
}

function Success(result) {
    jsonObj = JSON.parse(result);
    selectedChapterName = jsonObj[0].ChapterName;
    if (type == 2 && 'Hindi (Kruti dev Font)' == language) {
        initialParaUniData = jsonObj[0].ChapterUnicode && jsonObj[0].ChapterUnicode.split(' ');
    }

    $('#ContentPlaceHolder1_txtParaGraph').text('');
    jsonObj.map(function (item, index) {
        var title = 'Please practise here for ' + item.Chapter.substring(0, 20) + ' ...';
        $("#uiChapter").append('<li title= "' + title + '" style="padding: 5px;border-radius: 5px;box-shadow: 0px 0px 0px 1px #EEE; background: #232323; " onclick="bindChapter(' + index + ',event,' + "'" + item.ChapterName + "'" + ');" id=' + index + '><a><span class="list list--inline btn--wrap">' + item.ChapterName + '</span></a></li>');
    });
    if (jsonObj.length > 0) {
        $('#ContentPlaceHolder1_Button3').prop('disabled', false);
        var paraElm = $('#ContentPlaceHolder1_txtParaGraph');
        paraElm.text(jsonObj[0].Chapter);
        isChapterSeleted = true;
    } else {
        $('#ContentPlaceHolder1_Button3').prop('disabled', true);
    }
    $("#uiChapter li").first().css("background", "brown");
    $("#uiChapter li a").first().css("color", "#ffffff");
    initializationForAnimationTyping();
}

function Failure(error) {
    alert(error);
}

function startTest(e) {
    //e.stopPropagation();
    // e.preventDefault();
    if (!isChapterSeleted) {
        return false;
    }
    if (language == -1) {

        return false;
    }
    if ($('#userName').val().trim() == '') {
        $('#userName').css('border', '1px solid red');
        return false;
    }
    $('#userName').css('border', '1px solid transparent');
    if (type == -1) {
        //$('#ddlType').css('border', '1px solid red');
        return false;
    }
    $('#ContentPlaceHolder1_txtParaGraph').scrollTop(0);
    countScroll = 0;
    $('#resultTbl').css('display', 'none');
    resetResult();
    wrongWord = 0;
    rightWord = 0;
    totalWord = 0;

    //  $('#ddlTime').css('border', '1px solid transparent');
    // $('#ddlLanguage').css('border', '1px solid gray');
    //  var interval =  $("#ddlTime option:selected").val();
    //language = $("#ddlLanguage option:selected").val();
    interval = $("#ddlTime option:selected").val();

    if (type == 2 && interval == -1) {
        $('#ddlTime').css('border', '1px solid red');
        return false;
    }
    $('#ContentPlaceHolder1_txtTyping').css('display', 'none');
    $('#ContentPlaceHolder1_txtTyping1').css('display', 'none');
    $('#animationEditor').css('display', 'none');
    $('#userName').css('display', 'inline');
    $('#ContentPlaceHolder1_Button3').css('display', 'inline');
    //  $("#keyboard").remove();
    currentTypingElm = language == 'English' || language == 'Hindi (Kruti dev Font)' ? $('#ContentPlaceHolder1_txtTyping') : $('#ContentPlaceHolder1_txtTyping1');
    if (userType == 'Advanced') {
        $('#English').css('display', 'none');
        $('#HindiMangal').css('display', 'none');
        $('#HindiKrutiDev').css('display', 'none');

        $('#btnCheckResult').css('display', 'initial');
        currentTypingElm.css('display', 'block');
        currentTypingElm.prop('disabled', false);
        if (language == 'English') {
            currentTypingElm.prop('placeholder', 'Please type highlighted word here...');
            currentTypingElm.removeClass();
            // GetInscriptTyping();
        } else if (language == 'Hindi (Mangal Font)') {
                if (!currentTypingElm.hasClass("Inscript")) {
                    currentTypingElm.prop('placeholder', 'हाईलाइट किया हुआ शब्द टाइप करें ... ');
                    currentTypingElm.addClass('Inscript');
                    GetInscriptTyping();
                }
            } else {
                currentTypingElm.prop('placeholder', 'gkbZykbV fd;k gqvk kCn Vkbi djsa --- ');
                currentTypingElm.addClass('hindiFont');
            }
        // var lang = language;
        //PageMethods.fetchTypingPara(lang, type, Success, Failure);
        currentTypingElm.val('');
        currentTypingElm.prop('disabled', false);
        currentTypingElm.focus();
        if (typeTimeInterval) {
            clearInterval(typeTimeInterval);
        }
        // Update the count down every 1 second
        interval = interval * 60;
        var timeFontIcon = '<i class="fa fa-clock-o"></i>';
        if (type == 2) {
            typeTimeInterval = setInterval(function () {

                document.getElementById("demo").innerHTML = interval-- + "s " + timeFontIcon;

                // if the count down is over, write some text
                if (interval < 0) {

                    document.getElementById("demo").innerHTML = "expired " + timeFontIcon;
                    // $('#btnCheckResult').prop('disabled', false);
                    currentTypingElm.prop('disabled', true);
                    checkResult();
                }
            }, 1000);
        } else {
            document.getElementById("demo").innerHTML = '';
            clearInterval(typeTimeInterval);
        }
        // $('#btnCheckResult').prop('disabled', false);
        initialParaData = $('#ContentPlaceHolder1_txtParaGraph').text().split(' ');
        initialParaGraph = $('#ContentPlaceHolder1_txtParaGraph').text();
        var data = $('#ContentPlaceHolder1_txtParaGraph').text().replace(initialParaData[0], '<span class="nxtTyTxtColor">' + initialParaData[0] + '</span>');
        $('#ContentPlaceHolder1_txtParaGraph').html(data);
        if (type == 2 && 'Hindi (Kruti dev Font)' == language && initialParaUniData.length > 0) {
            initialParaData = initialParaUniData;
        }

        return false;
    } else {
        $('#btnCheckResult').css('display', 'none');
        $('#animationEditor').css('display', 'block');
        $('#userName').css('display', 'none');
        $('#ContentPlaceHolder1_Button3').css('display', 'none');
        //initializationForAnimationTyping();
    }
}
function checkResult() {
    $('#resultTbl').css('display', 'table-row');
    $('#spnRightWord').text(rightWord);
    $('#spnWrongWord').text(wrongWord);
    var exactMinute = ($("#ddlTime option:selected").val() * 60 - interval) / 60;
    var accuracy = totalWord == 0 ? 0 : rightWord / (rightWord + wrongWord) * 100;
    $('#spnAccuracy').text(accuracy.toFixed(2) + '%');
    if (type == 2) {
        $('#tdNetWordPM').css('display', 'initial');
        $('#tdGrossWordPM').css('display', 'initial');

        var netWordPerMin = rightWord / exactMinute;
        $('#spanNetWordPM').text(netWordPerMin.toFixed(2));
        var grossWordPerMin = (wrongWord + rightWord) / exactMinute;
        $('#spanGrossWordPM').text(grossWordPerMin.toFixed(2));
    } else {
        $('#tdNetWordPM').css('display', 'none');
        $('#tdGrossWordPM').css('display', 'none');
    }
    currentTypingElm.prop('disabled', true);
    clearInterval(typeTimeInterval);
    return false;
}
function resetResult() {
    $('#spnRightWord').text('');
    $('#spnWrongWord').text('');
    $('#spnAccuracy').text('');
    $('#spanNetWordPM').text('');
    $('#spanGrossWordPM').text('');
}
function GetPosition(string, subString, position) {
    return string.split(subString, position).join(subString).length;
}
function typeClicked(typeId) {
    correctTypedChar = '';
    $('#animationEditor').css('display', 'none');
    $('#animationEditorHindiMangal').css('display', 'none');
    $('#animationEditorHindiKruti').css('display', 'none');
    $('#resultTbl').css('display', 'none');
    $('#btnCheckResult').css('display', 'none');
    $('#ContentPlaceHolder1_txtTyping').prop('disabled', true);
    type = typeId ? typeId : -1;
    // var language = $("#ddlLanguage option:selected").val();
    clearInterval(typeTimeInterval);
    initializeButtonAndHands();
    if (type == 2 && language == 'English') {
        $('#ContentPlaceHolder1_txtTyping').css('display', 'block');
        $('#ContentPlaceHolder1_txtTyping1').css('display', 'none');
    } else if (type == 2 && ['Hindi (Mangal Font)', 'Hindi (Kruti dev Font)'].indexOf(language) > -1) {
        $('#ContentPlaceHolder1_txtTyping1').css('display', 'block');
        $('#ContentPlaceHolder1_txtTyping').css('display', 'none');
    }
    if (type == 1 && language == 'English') {
        $('#animationEditor').css('display', 'block');
        $('#animationEditorHindiMangal').css('display', 'none');
        $('#animationEditorHindiKruti').css('display', 'none');
    } else if (type == 1 && ['Hindi (Mangal Font)'].indexOf(language) > -1) {
        $('#animationEditor').css('display', 'none');
        $('#animationEditorHindiMangal').css('display', 'block');
        $('#animationEditorHindiKruti').css('display', 'none');
    } else if (type == 1 && ['Hindi (Kruti dev Font)'].indexOf(language) > -1) {
        $('#animationEditor').css('display', 'none');
        $('#animationEditorHindiMangal').css('display', 'none');
        $('#animationEditorHindiKruti').css('display', 'block');
    }
    document.getElementById("demo").innerHTML = '';
    if (type != -1) {
        $('#ddlType').css('border', '1px solid gray');
        if (type == '2') {
            $('#ddlTime').css('display', 'inline');
            $('#spnTime').css('display', 'inline');
            $('#ddlTime').prop('selectedIndex', 0);
            $('#btnAdvanced').css('background', 'brown');
            $('#btnAdvanced').css('color', '#ffffff');
            $('#btnAdvanced').css('border-color', '#cd926d');
            $('#btnBeginner').css('background', '#232323');
            $('#btnBeginner').css('color', '#fff');
            $('#btnBeginner').css('border-color', '#cd926d');
            $('#userName').css('display', 'inline');
            $('#ContentPlaceHolder1_Button3').css('display', 'inline');
            $('#ContentPlaceHolder1_txtParaGraph').css('height', '210px');
            $('.heighttyping').css('height', 'auto');
            // $('#ContentPlaceHolder1_txtParaGraph').css('white-space', 'unset');    height: auto;
            $('#languageHeading').text('');
            $('.thumbnail_box').addClass('AutoHide');
            userType = 'Advanced';
        } else {
            $('#btnBeginner').css('background', 'brown');
            $('#btnBeginner').css('color', '#ffffff');
            $('#btnBeginner').css('border-color', '#cd926d');
            $('#btnAdvanced').css('background', '#232323');
            $('#btnAdvanced').css('color', '#fff');
            $('#btnAdvanced').css('border-color', '#cd926d');
            $('#ddlTime').css('display', 'none');
            $('#spnTime').css('display', 'none');
            $('#userName').css('display', 'none');
            $('.heighttyping').css('height', '100%');
            $('#ContentPlaceHolder1_Button3').css('display', 'none');
            if ('Hindi (Mangal Font)' == language) {
                $('#ContentPlaceHolder1_txtParaGraph').css('height', '120px');
                $('#languageHeading').text('हिन्दी मंगल/यूनिकोड टाइपिंग सीखने हेतु अध्याय');
            } else if ('Hindi (Kruti dev Font)' == language) {
                $('#ContentPlaceHolder1_txtParaGraph').css('height', '120px');
                $('#languageHeading').text('हिन्दी क्रुती देव टाइपिंग सीखने हेतु अध्याय');
            } else if ('English' == language) {
                $('#ContentPlaceHolder1_txtParaGraph').css('height', '130px');
                $('#languageHeading').text(' Learn English Typing For Beginners');
            }
            $('#ContentPlaceHolder1_txtTyping').css('display', 'none');
            $('#ContentPlaceHolder1_txtTyping1').css('display', 'none');
            $('.thumbnail_box').removeClass('AutoHide');
            // $('#ContentPlaceHolder1_txtParaGraph').css('white-space', 'nowrap');
            userType = 'Beginner';
        }
        // return false;
    }
    if (language == -1) {
        // $('#ddlLanguage').css('border', '1px solid red');
        return false;
    }
    $("#uiChapter").empty();
    // var strChapterData = $('#<%=hidData.ClientID%>').val();
    // PageMethods.fetchTypingPara(language, type, Success, Failure);
    $.ajax({
        type: "POST",
        url: "../Typing.aspx/fetchTypingPara", //It calls our web method 
        contentType: "application/json; charset=utf-8",
        data: "{lang:'" + language + "',type:'" + type + "'}",
        success: function success(msg) {
            if (msg.d) {
                Success(msg.d);
            }
        },
        error: function error(d) {
            alert(JSON.parse(d));
        }
    });
    // Success(strChapterData);
}
document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('keyup', function (event) {
        //  onKeyChange(event);
        event.preventDefault();
    });
});

window.addEventListener('keydown', function (event) {
    if (userType == 'Beginner') {
        console.log('keydown', event.key);
        if (event.keyCode == 32 && event.target == document.body) {
            event.preventDefault();
        }
        if (event.getModifierState("CapsLock")) {
            alert('Please off caps lock to practice typing.');
        }
        onKeyChange(event);
    }
});
function initializationForAnimationTyping() {

    // seprData = $('#ContentPlaceHolder1_txtParaGraph').html(content);
    content = $('#ContentPlaceHolder1_txtParaGraph').text();
    dupContent = content;
    var firstChar = '';
    if (selectedChapterName.toLowerCase() == chapterEight.toLowerCase() || krutiSpecialChpt.indexOf(selectedChapterName) > -1 && language == 'Hindi (Kruti dev Font)') {
        firstChar = $('#ContentPlaceHolder1_txtParaGraph').text().trim().split(' ')[0];
        sepChar = joinCharWithSpace(content.split(' '));
    } else {
        firstChar = $('#ContentPlaceHolder1_txtParaGraph').text().trim()[0];
        sepChar = content.split('');
    }
    //

    var hindiLetter = {};

    if (language == 'Hindi (Mangal Font)') {
        hindiLetter = maapingHindWithEnglish.find(function (item) {
            return item.mangal == firstChar;
        });
    } else if (language == 'Hindi (Kruti dev Font)') {
        hindiLetter = maapingHindWithEnglish.find(function (item) {
            return item.kruti == firstChar;
        });
    } else if (language == 'English') {
        hindiLetter = maapingHindWithEnglish.find(function (item) {
            return item.english == firstChar;
        });
    }
    if (hindiLetter) {
        firstChar = hindiLetter.english;
    }
    var charCode = firstChar.toLowerCase().charCodeAt(0);
    if (enterSign == firstChar) {
        firstChar = getSpecialKeyEquivalent(firstChar);
        charCode = 13;
    }

    $('.key-' + charCode).addClass('is-active');

    var letter = isLetter(firstChar);
    var isUpper = false;
    if (letter) {
        if (firstChar == firstChar.toUpperCase()) {
            isUpper = true;
        }
        if (firstChar == firstChar.toLowerCase()) {
            isUpper = false;
        }
        setHandsOnKeys(firstChar, isUpper, letter);
    } else {
        setHandsOnKeys(firstChar, isUpper, false);
    }
}

//function autoScrolltxtParagraph(str, scrollCharacter) {
//    //  var str = event.currentTarget.value;
//    if (str.length > (scrollCharacter * (countScroll + 1))) {
//        if (countScroll < 4) {
//            scrolHeight = 16
//        } else {
//            scrolHeight = 25;
//        }
// $('#ContentPlaceHolder1_txtParaGraph').scrollTop(scrolHeight * ++countScroll);
//    }
//}
scrollAmount = 0;
scrollStartChar = 180;
function sideScroll(scrolHeight, str, scrollCharacter, count, isTopRowChap) {
    strCount = isTopRowChap ? count : str.length;
    if (str.length > scrollCharacter * (countScroll + 1) + scrollStartChar) {
        if (countScroll < 4) {
            scrolHeight = 20;
        } else {
            scrolHeight = 16;
        }
        if (language == 'Hindi (Mangal Font)' || language == 'Hindi (Kruti dev Font)') {
            if (countScroll < 4) {
                scrolHeight = 25;
            } else {
                scrolHeight = 20;
            }
        }
        $('#ContentPlaceHolder1_txtParaGraph').scrollTop(scrolHeight * ++countScroll);
    }
}

function scrollTypingchanged(event) {
    scrolHeight = 25;
    $('#ContentPlaceHolder1_txtParaGraph').scrollTop(scrolHeight * ++countScroll);
}

function onTextChnage(event) {
    event.stopPropagation();

    str = event.currentTarget.value;
    //if ('ऒ') {
    //} else if('ॊ') {
    //}
    event.currentTarget.value = event.currentTarget.value.replace(/ऒ/g, 'ठ').replace(/ॊ/g, 'ट');
    var typedText = event.currentTarget.value.trim();
    var data = event.currentTarget.value.split(' ');
    var paraData = $('#ContentPlaceHolder1_txtParaGraph').text().split(' ');
    var paragraph = $('#ContentPlaceHolder1_txtParaGraph').text();
    var $textarea = $('#ContentPlaceHolder1_txtTyping1');
    $textarea.scrollTop($textarea[0].scrollHeight);
    if (event.keyCode !== 8) {
        if (str.charAt(str.length - 1) == " ") {

            var total = 0;
            var highlitedStr = '';
            var stringLength = 0;
            var typedData = [];
            var wordSpace = 1;
            wrongWord = 0;
            rightWord = 0;
            totalWord = initialParaData.length;
            data = data.filter(function (item) {
                return item != "";
            });
            var wordLength = 0;
            var totalOccupCount = 35;
            var wordSpace = 2;
            for (var count = 0; count < data.length; count++) {
                if (initialParaData[count] == data[count]) {
                    typedData.push(initialParaData[count]);
                    var countWord = typedData.filter(function (word) {
                        return word == initialParaData[count];
                    });
                    var index = wordLength;
                    paraData[count] = paraData[count].replace('nxtTyTxtColor', 'TypedTxtColor');
                    paraData[count] = paraData[count].replace(paraData[count], '<span class="TypedTxtColor">' + paraData[count] + '</span>');
                    paraData[count + 1] = paraData[count + 1].replace(paraData[count + 1], '<span class="nxtTyTxtColor">' + paraData[count + 1] + '</span>');
                    paragraph = paraData.join(" ");
                    ++rightWord;
                } else {
                    var index = wordLength;
                    paraData[count] = paraData[count].replace('nxtTyTxtColor', 'wrongTxtColor');

                    paraData[count] = paraData[count].replace(paraData[count], '<span class="wrongTxtColor">' + paraData[count] + '</span>');
                    paraData[count + 1] = paraData[count + 1].replace(paraData[count + 1], '<span class="nxtTyTxtColor">' + paraData[count + 1] + '</span>');
                    paragraph = paraData.join(" ");
                    ++wrongWord;
                }
            }
            var extractedText = ""; // paragraph.substring(total, paragraph.length);
            $('#ContentPlaceHolder1_txtParaGraph').html(paragraph);
        }
    } else {
        if (lastTypedValue[lastTypedValue.length - 1] == " ") {
            currentTypingElm.val(lastTypedValue);
            event.preventDefault();
            event.returnValue = false;
            return false;
        }
    }
    lastTypedValue = event.currentTarget.value;
}
function onTextTypingKeyPres() {
    if ((event.keyCode || event.which) == 13 || (event.keyCode || event.which) == 9) {
        event.preventDefault();
    }
}

// var seprData;
var count = 0;
var content;
var dupContent;
var extraKey = ['Shift', 'F12'];
var sepChar;
var mappingKey = [{ key: '1', left: 'images/hands/left-num-row-6.png', right: 'images/hands/right-resting-hand.png' }, { key: '2', left: 'images/hands/left-num-row-5.png', right: 'images/hands/right-resting-hand.png' }, { key: '3', left: 'images/hands/left-num-row-4.png', right: 'images/hands/right-resting-hand.png' }, { key: '4', left: 'images/hands/left-num-row-3.png', right: 'images/hands/right-resting-hand.png' }, { key: '5', left: 'images/hands/left-num-row-2.png', right: 'images/hands/right-resting-hand.png' }, { key: '6', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-num-row-0.png' }, { key: '7', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-num-row-1.png' }, { key: '8', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-num-row-2.png' }, { key: '9', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-num-row-3.png' }, { key: '0', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-num-row-4.png' }, { key: '-', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-num-row-5.png' }, { key: '=', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-num-row-6.png' }, { key: ' ', left: 'images/hands/left-resting-hand.png', right: 'images/hands/space.png' }, { key: 'q', left: 'images/hands/left-top-row-5.png', right: 'images/hands/right-resting-hand.png' }, { key: 'w', left: 'images/hands/left-top-row-4.png', right: 'images/hands/right-resting-hand.png' }, { key: 'e', left: 'images/hands/left-top-row-3.png', right: 'images/hands/right-resting-hand.png' }, { key: 'r', left: 'images/hands/left-top-row-2.png', right: 'images/hands/right-resting-hand.png' }, { key: 't', left: 'images/hands/left-top-row-1.png', right: 'images/hands/right-resting-hand.png' }, { key: 'y', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-1.png' }, { key: 'u', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-2.png' }, { key: 'i', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-3.png' }, { key: 'o', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-4.png' }, { key: 'p', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-5.png' }, { key: '[', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-6.png' }, { key: ']', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-7.png' }, { key: '\\', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-top-row-8.png' }, { key: 'a', left: 'images/hands/left-home-row-5.png', right: 'images/hands/right-resting-hand.png' }, { key: 's', left: 'images/hands/left-home-row-4.png', right: 'images/hands/right-resting-hand.png' }, { key: 'd', left: 'images/hands/left-home-row-3.png', right: 'images/hands/right-resting-hand.png' }, { key: 'f', left: 'images/hands/left-home-row-2.png', right: 'images/hands/right-resting-hand.png' }, { key: 'g', left: 'images/hands/left-home-row-1.png', right: 'images/hands/right-resting-hand.png' }, { key: 'h', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-home-row-1.png' }, { key: 'j', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-home-row-2.png' }, { key: 'k', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-home-row-3.png' }, { key: 'l', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-home-row-4.png' }, { key: ';', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-home-row-5.png' }, { key: "'", left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-home-row-6.png' }, { key: 'z', left: 'images/hands/left-bottom-row-5.png', right: 'images/hands/right-resting-hand.png' }, { key: 'x', left: 'images/hands/left-bottom-row-4.png', right: 'images/hands/right-resting-hand.png' }, { key: 'c', left: 'images/hands/left-bottom-row-3.png', right: 'images/hands/right-resting-hand.png' }, { key: 'v', left: 'images/hands/left-bottom-row-2.png', right: 'images/hands/right-resting-hand.png' }, { key: 'b', left: 'images/hands/left-bottom-row-1.png', right: 'images/hands/right-resting-hand.png' }, { key: 'n', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-1.png' }, { key: 'm', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-2.png' }, { key: ',', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-3.png' }, { key: '<', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-3.png' }, { key: '.', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-4.png' }, { key: '>', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-4.png' }, { key: '/', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-5.png' }, { key: '?', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-bottom-row-5.png' }, { key: '13', left: 'images/hands/left-resting-hand.png', right: 'images/hands/right-home-row-8.png' }];

var UppernoAlphaNumericChar = {
    '~': '`', '!': '1', '@': '2', '#': '3', '$': '4',
    '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '10', '_': '-', '+': '=', '{': '[',
    '}': ']', '|': '\\', ':': ';', '"': "'", '<': ',', '>': '.', '?': '/'
};

var enterSign = ['⏎'];
var relativePath = '../';

var maapingHindWithEnglish = [{ english: 'a', mangal: 'ो', kruti: 'ं' }, { english: 'A', mangal: 'ओ', kruti: '।' }, { english: 's', mangal: 'े', kruti: 'े' }, { english: 'S', mangal: 'ए', kruti: 'ै' }, { english: 'd', mangal: '्', kruti: 'क' }, { english: 'D', mangal: 'अ', kruti: 'क्' }, { english: 'f', mangal: 'ि', kruti: '​ि' }, { english: 'F', mangal: 'इ', kruti: 'थ्' }, { english: 'g', mangal: 'ु', kruti: 'ह' }, { english: 'G', mangal: 'उ', kruti: 'ळ' }, { english: 'h', mangal: 'प', kruti: 'ी' }, { english: 'H', mangal: 'फ', kruti: 'भ्' }, { english: 'j', mangal: 'र', kruti: 'र' }, { english: 'J', mangal: 'ऱ', kruti: 'श्र' }, { english: 'k', mangal: 'क', kruti: 'ा' }, { english: 'K', mangal: 'ख', kruti: 'ज्ञ' }, { english: 'l', mangal: 'त', kruti: 'स' }, { english: 'L', mangal: 'थ', kruti: 'स्' }, { english: ';', mangal: 'च', kruti: 'य' }, { english: ':', mangal: 'छ', kruti: 'रू' }, { english: "'", mangal: 'ट', kruti: 'ष्' }, { english: '"', mangal: 'ठ', kruti: 'श्' }, { english: 'Enter', mangal: 'Enter', kruti: 'Enter' }, { english: 'q', mangal: 'ौ', kruti: 'ु' }, { english: 'Q', mangal: 'औ', kruti: 'फ' }, { english: 'w', mangal: 'ै', kruti: 'ू' }, { english: 'W', mangal: 'ऐ', kruti: 'ॅ' }, { english: 'e', mangal: 'ा', kruti: 'म' }, { english: 'E', mangal: 'आ', kruti: 'म्' }, { english: 'r', mangal: 'ी', kruti: 'त' }, { english: 'R', mangal: 'ई', kruti: 'त्' }, { english: 't', mangal: 'ू', kruti: 'ज' }, { english: 'T', mangal: 'ऊ', kruti: 'ज्' }, { english: 'y', mangal: 'ब', kruti: 'ल' }, { english: 'Y', mangal: 'भ', kruti: 'ल्' }, { english: 'u', mangal: 'ह', kruti: 'न' }, { english: 'U', mangal: 'ङ', kruti: 'न्' }, { english: 'i', mangal: 'ग', kruti: 'प' }, { english: 'I', mangal: 'घ', kruti: 'प्' }, { english: 'o', mangal: 'द', kruti: 'व' }, { english: 'O', mangal: 'ध', kruti: 'व्' }, { english: 'p', mangal: 'ज', kruti: 'च' }, { english: 'P', mangal: 'झ', kruti: 'च्' }, { english: '[', mangal: 'ड', kruti: 'क्ष्' }, { english: '{', mangal: 'ढ', kruti: 'क्ष्' }, { english: ']', mangal: '़', kruti: ',' }, { english: '}', mangal: 'ञ', kruti: 'द्व' }, { english: '\\', mangal: 'ॉ', kruti: '?' }, { english: '|', mangal: 'ऑ', kruti: 'द्य' }, { english: 'z', mangal: 'ॆ', kruti: 'र' }, { english: 'Z', mangal: 'ऎ', kruti: 'श्र्' }, { english: 'x', mangal: 'ं', kruti: 'ग' }, { english: 'X', mangal: 'ँ', kruti: 'ग्' }, { english: 'c', mangal: 'म', kruti: 'ब' }, { english: 'C', mangal: 'ण', kruti: 'ब्' }, { english: 'v', mangal: 'न', kruti: 'अ' }, { english: 'V', mangal: 'ऩ', kruti: 'ट' }, { english: 'b', mangal: 'व', kruti: 'इ' }, { english: 'B', mangal: 'ऴ', kruti: 'ठ' }, { english: 'n', mangal: 'ल', kruti: 'द' }, { english: 'N', mangal: 'ळ', kruti: 'छ' }, { english: 'm', mangal: 'स', kruti: 'ड' }, { english: 'M', mangal: 'श', kruti: 'उ' }, { english: ',', mangal: ',', kruti: ',' }, { english: '<', mangal: 'ष', kruti: 'ढ' }, { english: '.', mangal: '.', kruti: '.' }, { english: '>', mangal: '।', kruti: 'झ' }, { english: '/', mangal: 'य', kruti: 'ध्' }, { english: '?', mangal: 'य़', kruti: 'घ्' }, { english: '`', mangal: 'ॊ', kruti: 'ृ' }, { english: '~', mangal: 'ऒ', kruti: 'ृ' }, { english: '1', mangal: '१', kruti: '१' }, { english: '!', mangal: 'ऍ', kruti: '!' }, { english: '2', mangal: '२', kruti: '२' }, { english: '@', mangal: 'ॅ', kruti: '/' }, { english: '3', mangal: '३', kruti: '३' }, { english: '#', mangal: ' ्', kruti: 'रु' }, { english: '4', mangal: '४', kruti: '४' }, { english: '$', mangal: 'र्', kruti: '+' }, { english: '5', mangal: '५', kruti: '५' }, { english: '%', mangal: 'ज्ञ', kruti: ':' }, { english: '6', mangal: '६', kruti: '६' }, { english: '^', mangal: 'त्र', kruti: "'" }, { english: '7', mangal: '७', kruti: '७' }, { english: '&', mangal: 'क्ष', kruti: '—' }, { english: '8', mangal: '८', kruti: '८' }, { english: '*', mangal: 'श्र', kruti: "'" }, { english: '9', mangal: '९', kruti: '९' }, { english: '(', mangal: '(', kruti: ';' }, { english: '0', mangal: '०', kruti: '०' }, { english: ')', mangal: ')', kruti: 'द्ध' }, { english: '-', mangal: '-', kruti: '-' }, { english: '_', mangal: 'ः', kruti: 'ऋ' }, { english: '=', mangal: 'ृ', kruti: '=' }, { english: '+', mangal: 'ऋ', kruti: '़' }, { english: '⏎', mangal: '⏎', kruti: '⏎' }];

//  { english: '13', mangal: '13', kruti: '13' },
function setHandsOnKeys(typedChar, isUpper, isLetter) {
    var animationType = '';
    if (language == 'Hindi (Mangal Font)') {
        animationType = 'mangal';
    } else if (language == 'Hindi (Kruti dev Font)') {
        animationType = 'kruti';
    }

    if (isLetter == false) {
        if (UppernoAlphaNumericChar[typedChar]) {
            isUpper = true;
            typedChar = UppernoAlphaNumericChar[typedChar];
        } else {
            isUpper = false;
        }
    }

    if (enterSign == typedChar) {
        typedChar = getSpecialKeyEquivalent(typedChar);
    }
    var filterData = mappingKey.filter(function (item) {
        return item.key.toLowerCase() == typedChar.toLowerCase();
    });

    if (filterData.length > 0) {
        if (isUpper) {
            $('#' + animationType + 'leftHand').attr('src', relativePath + filterData[0].left);
            $('#' + animationType + 'rightHand').attr('src', relativePath + filterData[0].right);
            if (filterData[0].left.indexOf('left') > -1 && filterData[0].left.indexOf('left-resting') == -1) {
                $('.key-16.right').addClass('is-active'); //right-bottom-row-6.png"
                $('#' + animationType + 'rightHand').attr('src', relativePath + 'images/hands/right-bottom-row-6.png');
            } else if (filterData[0].right.indexOf('right') > -1 && filterData[0].right.indexOf('right-resting') == -1) {
                $('.key-16.left').addClass('is-active');
                $('#' + animationType + 'leftHand').attr('src', relativePath + 'images/hands/left-bottom-row-7.png');
            }
        } else {
            $('#' + animationType + 'leftHand').attr('src', relativePath + filterData[0].left);
            $('#' + animationType + 'rightHand').attr('src', relativePath + filterData[0].right);
        }
    }
}
function initializeButtonAndHands() {
    var animationType = '';
    $('#' + animationType + 'leftHand').attr('src', relativePath + 'images/hands/left-resting-hand.png');
    $('#' + animationType + 'rightHand').attr('src', relativePath + 'images/hands/right-resting-hand.png');
    $('.is-active').removeClass('is-active');
    $('.is-wrong').removeClass('is-wrong');
    count = 0;
}

function getSpecialKeyEquivalent(str) {
    return "13";
}

function isLetter(str) {
    var letterNumber = /^[a-zA-Z]+$/;
    if (str.match(letterNumber)) {
        return true;
    } else {

        return false;
    }
}

function joinCharWithSpace(splitParaWithOutSpace) {
    var joinData = [];
    for (var char = 0; char < splitParaWithOutSpace.length; char++) {
        joinData.push(splitParaWithOutSpace[char]);
        joinData.push(' ');
    }
    return joinData;
}
var typedChars = '';
var correctTypedChar = '';
var nextCorrectTypedChar = '';
function onKeyChange(event) {
    // console.log('event.key up   ' + event.key);

    if (extraKey.indexOf(event.key) > -1) {
        return false;
    } else {
        typedChars += event.key;
    }
    var isUpper = true;
    var trimmedData = content;
    var actuallChar = event.key;
    var lastChar = typedChars[typedChars.length - 1];
    var isTopRowChap = false;

    //var actuallChar = event.key;
    var hindiLetter = maapingHindWithEnglish.find(function (item) {
        return item.english == actuallChar;
    });
    var scrollLetterCount = 60;
    var scrolHeight = 16;
    if (language == 'Hindi (Mangal Font)' && hindiLetter) {
        actuallChar = hindiLetter.mangal;
        scrollLetterCount = 55;
        // scrolHeight = 10;
    } else if (language == 'Hindi (Kruti dev Font)' && hindiLetter) {
            actuallChar = hindiLetter.kruti;
            scrollLetterCount = 55;
            //  scrolHeight = 10;
        }
    if (enterSign == content[count] && actuallChar == "Enter") {
        actuallChar = '⏎'; //getSpecialKeyEquivalent(actuallChar)
    }
    var splitParaWithOutSpace = [];
    var splitPara = [];
    if (selectedChapterName.toLowerCase() == chapterEight.toLowerCase() || krutiSpecialChpt.indexOf(selectedChapterName) > -1 && language == 'Hindi (Kruti dev Font)') {
        splitParaWithOutSpace = content.split(' ');
        isTopRowChap = true;
    }

    splitPara = joinCharWithSpace(splitParaWithOutSpace);

    if (content.length != count) {
        if (content && (splitPara.length == 0 && (content[count] == actuallChar || lastChar.charCodeAt(0) < 97 && content[count] == lastChar) || splitPara.length > 0 && splitPara[count] == actuallChar)) {
            //  var lines = $('#ContentPlaceHolder1_txtParaGraph').text().split('\n');
            //  var charInOneLine = lines[countScroll] ? lines[countScroll].length : 93;
            var extractTypeChar = isTopRowChap ? splitPara[count] : content[count];
            correctTypedChar += actuallChar;
            // autoScrolltxtParagraph(correctTypedChar, 75);
            sideScroll(scrolHeight, correctTypedChar, scrollLetterCount, count, isTopRowChap);
            sepChar[count] = '<span class="screenBasic-letter is-char-right">' + extractTypeChar + '</span>';
            count++;
            var trimDataVar = isTopRowChap ? splitPara[count] : trimmedData[count];
            if (trimDataVar) {
                var nextLetter = maapingHindWithEnglish.find(function (item) {
                    if (language == 'Hindi (Mangal Font)') {
                        return item.mangal == trimDataVar;
                    } else if (language == 'Hindi (Kruti dev Font)') {
                        return item.kruti == trimDataVar;
                    } else if (language == 'English') {
                        return item.english == trimDataVar;
                    }
                });

                if (!nextLetter) {
                    nextLetter = { english: trimDataVar };
                }
                nextCorrectTypedChar = correctTypedChar + nextLetter.english;
                // actuallChar = '⏎';//getSpecialKeyEquivalent(actuallChar)
                var AsciiCharVal = nextCorrectTypedChar[count] == '⏎' ? 13 : isTopRowChap ? nextLetter.english.charCodeAt(0) : nextCorrectTypedChar.charCodeAt(count);
                var nextChar = trimDataVar;
                sepChar[count] = '<span class="screenBasic-letter is-char-active">' + nextChar + '</span>';
                var finalPara = isTopRowChap ? sepChar.join(' ') : sepChar.join('');
                $('#ContentPlaceHolder1_txtParaGraph').html(finalPara);
                $('.is-active').removeClass('is-active');
                $('.is-wrong').removeClass('is-wrong');
                if (nextLetter && isLetter(nextLetter.english)) {
                    if (nextLetter.english == nextLetter.english.toUpperCase()) {
                        isUpper = true;
                    }
                    if (nextLetter.english == nextLetter.english.toLowerCase()) {
                        isUpper = false;
                    }
                    //.screenBasic-letter.is-active
                    $('.key-' + (32 + AsciiCharVal) + ',.key-' + AsciiCharVal).addClass('is-active');
                    setHandsOnKeys(nextLetter.english, isUpper, true);
                } else if (nextLetter) {
                    $('.key-' + AsciiCharVal).addClass('is-active');
                    setHandsOnKeys(nextLetter.english, isUpper, false);
                }
            }
        } else {
            if (content) {
                var TC = 0;
                var wrongTypedTxt = nextCorrectTypedChar;
                var isUpper = false;
                var AciiValue;
                var typedChar = nextCorrectTypedChar[nextCorrectTypedChar.length - 1] ? nextCorrectTypedChar[nextCorrectTypedChar.length - 1] : '';
                if (isLetter(typedChar) == false) {
                    if (UppernoAlphaNumericChar[typedChar]) {
                        TC = 0;
                        wrongTypedTxt = UppernoAlphaNumericChar[typedChar];
                        AciiValue = wrongTypedTxt.charCodeAt(TC);
                        isUpper = true;
                        typedChar = UppernoAlphaNumericChar[typedChar];
                    } else {
                        wrongTypedTxt = typedChar == '⏎' ? '13' : typedChar.charCodeAt(TC);
                        AciiValue = wrongTypedTxt; //wrongTypedTxt.charCodeAt(TC)
                        //  wrongTypedTxt = typedChar;
                        isUpper = false;
                    }
                } else {
                    TC = count;
                    wrongTypedTxt = nextCorrectTypedChar.toLowerCase();
                    AciiValue = wrongTypedTxt.charCodeAt(TC);
                    if (typedChar.charCodeAt(0) < 97) {
                        isUpper = true;
                    }
                }

                var filterData = mappingKey.filter(function (item) {
                    return item.key.toLowerCase() == typedChar.toLowerCase();
                });

                if (filterData.length > 0) {
                    if (isUpper) {
                        if (filterData[0].left.indexOf('left') > -1 && filterData[0].left.indexOf('left-resting') == -1) {
                            $('.key-16.right').addClass('is-wrong');
                        } else if (filterData[0].right.indexOf('right') > -1 && filterData[0].right.indexOf('right-resting') == -1) {
                            $('.key-16.left').addClass('is-wrong');
                        }
                    }
                }
                $('.key-' + AciiValue).addClass('is-wrong');
            }
        }
    } else {
        alert('chapter is finished');
    }
}

