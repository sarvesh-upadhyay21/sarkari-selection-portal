<%@ Page Title="" Language="C#" MasterPageFile="~/MasterPage.master" AutoEventWireup="true" CodeFile="Typing.aspx.cs" Inherits="Typing" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">

    
    <script src="../../Scripts/modernizr-2.5.3.js"></script>
    <script src="../../Scripts/jquery-1.7.1.js" type="text/javascript"></script>
    <script src="../../Scripts/jquery-ui-1.8.20.js" type="text/javascript"></script>
    <script src="../../Scripts/typingJS.min.js" type="text/javascript"></script>





</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="Server">
    <div id="loading">
        <img id="loading-image" src="../../images/ssLoader.gif" alt="Loading..." />
    </div>
    <div class="heighttyping">
        <div class="row">
            <%--  <div class="col-md-12 movie">
                <div class="thumbnail">
                    <!-- Typing -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="8186113250"
                        data-ad-format="auto"
                        data-full-width-responsive="true"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>--%>
            <asp:ScriptManager ID='ScriptManager1' runat='server' EnablePageMethods='true' />
            <div class="col-md-3 movie">
                <div class="thumbnail">
                    <div class="list list--inline btn--wrap">
                        <div class="autoDiv">
                            <div style="padding-left: 3px;" class="btnDiv">
                                <input type="button" class="btn btn--a btn--shadow_b btn--double-arrow btn--arrow-animation list-item btnBeginnerAdvanced" id="btnBeginner" onclick="typeClicked('1');" value="Beginner" />
                                <input type="button" class="btn btn--a btn--shadow_b btn--double-arrow btn--arrow-animation list-item btnBeginnerAdvanced" id="btnAdvanced" onclick="typeClicked('2');" value="Adavance" />
                            </div>
                        </div>
                        <ul id="uiChapter" class="ulpadding" style="overflow: auto; height: auto">
                        </ul>
                    </div>
                </div>
                <div class="thumbnail">
                    <marquee id="ml" scrolldelay="5" scrollamount="5" style="text-align: center" width="100%" height="250px" onmouseover="this.stop()" onmouseout="this.start()" behavior="alternate" direction="up" loop="100">

                        <asp:DataList ID="DataList3" runat="server" Width="100%" BorderStyle="None" RepeatColumns="1">
                            <ItemTemplate>

                                <div runat="server" id="divdt" style="">
                                    <h4 style="margin: 0px; line-height: 15px; background-color: ">
                                        <asp:HiddenField runat="server" ID="hidHSId" Value='<%#Eval("SId") %>' />
                                        <asp:HiddenField runat="server" ID="hidHCId" Value='<%#Eval("CId") %>' />
                                        <asp:HiddenField runat="server" ID="hidHAvaration" Value='<%#Eval("Avaration") %>' />

                                        <asp:LinkButton ID="lnkbtnHotDetailsMarquee" runat="server" Text='<%# Eval("SubCatName")%>' ToolTip='<%# Eval("SubCatName")%>' Style="text-transform: capitalize !important; font-size: 12px; text-decoration: underline" OnClick="lnkbtnHotDetailsMarquee_Click" ForeColor="darkblue" OnClientClick="return PostToNewWindow();"></asp:LinkButton>
                                    </h4>
                                </div>
                            </ItemTemplate>
                        </asp:DataList>
                    </marquee>
                </div>
            </div>
            <div class="col-md-9 movie">
                <asp:HiddenField ID="hidData" runat="server" Value="" />
                <div class="thumbnail" style="min-height: 0px; margin-bottom: 0px; height: 55px">
                    <h2 class="h2Class" style="text-align: center; color: #af3a2f" id="languageHeading">For Beginners! English Typing Learn</h2>
                    <select style="display: none;" id="ddlTime" class="ddlSize1" onchange="onTimeSelect()">
                        <option value="-1">Select Time(In Min)</option>
                        <option value="2">2</option>
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="15">15</option>
                    </select>
                    <input type="text" id="userName" placeholder="Enter Your Name" value="" class="textName" />
                    <input type="button" id="Button3" onclick="startTest(event);" class="btnStartTest" runat="server" value="Start Test" />
                </div>
            </div>
            <div class="col-md-9 movie">
                <div class="thumbnail" id="KeySection">
                    <div class="caption">
                        <div style="text-align: center; color: #000;">
                            <div id="txtParaGraph" style="width: 100%; height: 62px; text-align: justify; font-size: 22px; overflow: auto" runat="server">
                            </div>
                        </div>
                        <div id="animationEditor" style="display: none; text-align: center; padding-top: 0px">
                            <div class="cell js-keyboard-holder">

                                <div class="keyboard--hands keyboard--hasSettings  keyboard keyboard--a keyboard--c keyboard--full">

                                    <div class="keyboard-row">
                                        <div class="keyboard-key key key--a key-96 key--rspnsv key--duo key-126 key-96-dead">
                                            <div class="key-label">~</div>
                                            <div class="key-label">
                                                `
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-49 key--rspnsv key--duo key-33">
                                            <div class="key-label">!</div>
                                            <div class="key-label">
                                                1
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-50 key--rspnsv key--duo key-64">
                                            <div class="key-label">@</div>
                                            <div class="key-label">
                                                2
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-51 key--rspnsv key--duo key-35">
                                            <div class="key-label">#</div>
                                            <div class="key-label">
                                                3
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-52 key--rspnsv key--duo key-36">
                                            <div class="key-label">$</div>
                                            <div class="key-label">
                                                4
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-53 key--rspnsv key--duo key-37">
                                            <div class="key-label">%</div>
                                            <div class="key-label">
                                                5
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-54 key--rspnsv key--duo key-94">
                                            <div class="key-label">^</div>
                                            <div class="key-label">
                                                6
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-55 key--rspnsv key--duo key-38">
                                            <div class="key-label">&amp;</div>
                                            <div class="key-label">
                                                7
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-56 key--rspnsv key--duo key-42">
                                            <div class="key-label">*</div>
                                            <div class="key-label">
                                                8
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-57 key--rspnsv key--duo key-40 key-170">
                                            <div class="key-label">(</div>
                                            <div class="key-label">
                                                9
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-48 key--rspnsv key--duo key-41 key-186">
                                            <div class="key-label">)</div>
                                            <div class="key-label">
                                                0
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-45 key--rspnsv key--duo key-95">
                                            <div class="key-label">_</div>
                                            <div class="key-label">
                                                -
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-61 key--rspnsv key--duo key-43">
                                            <div class="key-label">+</div>
                                            <div class="key-label">
                                                =
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-8 key--twoWords key--special key--special-r right" style="flex-basis: 74px">
                                            <div class="key-label">
                                                <span class="key-label--0">Del</span><span class="key-label--1">⌫</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="keyboard-row">
                                        <div class="keyboard-key key key--a key-9 key--twoWords key--special key--special-l left" style="flex-basis: 68px">
                                            <div class="key-label">
                                                <span class="key-label--0">Tab</span><span class="key-label--1">↹</span>
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-113 key--rspnsv">
                                            <div class="key-label">
                                                q
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-119 key--rspnsv">
                                            <div class="key-label">
                                                w
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-101 key--rspnsv key-180-dead">
                                            <div class="key-label">
                                                e
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-114 key--rspnsv">
                                            <div class="key-label">
                                                r
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-116 key--rspnsv">
                                            <div class="key-label">
                                                t
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-121 key--rspnsv">
                                            <div class="key-label">
                                                y
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-117 key--rspnsv key-168-dead">

                                            <div class="key-label">
                                                u

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-105 key--rspnsv key-710-dead">

                                            <div class="key-label">
                                                i

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-111 key--rspnsv">

                                            <div class="key-label">
                                                o

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-112 key--rspnsv">

                                            <div class="key-label">
                                                p

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-91 key--rspnsv key--duo key-123">

                                            <div class="key-label">{</div>

                                            <div class="key-label">
                                                [

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-93 key--rspnsv key--duo key-125">

                                            <div class="key-label">}</div>

                                            <div class="key-label">
                                                ]

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-92 key--rspnsv key--duo key-124" style="flex-basis: 48px">

                                            <div class="key-label">|</div>

                                            <div class="key-label">
                                                \

                                            </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-20 key--twoWords key--special key--special-l left" style="flex-basis: 83px">

                                            <div class="key-label">
                                                <span class="key-label--0" style="display: block; color: #fff;">Caps</span>
                                                <span class="key-label--1">Lock</span>
                                                <span class="key-label--2">⇪</span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-97 key--rspnsv">

                                            <div class="key-label">
                                                a

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-115 key--rspnsv">

                                            <div class="key-label">
                                                s

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-100 key--rspnsv">

                                            <div class="key-label">
                                                d

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-102 key--rspnsv">

                                            <div class="key-label">
                                                f

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-103 key--rspnsv">

                                            <div class="key-label">
                                                g

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-104 key--rspnsv">

                                            <div class="key-label">
                                                h

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-106 key--rspnsv">

                                            <div class="key-label">
                                                j

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-107 key--rspnsv">

                                            <div class="key-label">
                                                k

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-108 key--rspnsv">

                                            <div class="key-label">
                                                l

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-59 key--rspnsv key--duo key-58">

                                            <div class="key-label">:</div>

                                            <div class="key-label">
                                                ;

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-39 key--rspnsv key--duo key-34">

                                            <div class="key-label">"</div>

                                            <div class="key-label">
                                                '

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-13 key--twoWords key--special key--special-r right" style="flex-basis: 83px">

                                            <div class="key-label">
                                                <span class="key-label--0">Enter</span><span class="key-label--1">⏎</span>
                                            </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-16 key--twoWords key--special key--special-l left" style="flex-basis: 108px">

                                            <div class="key-label">
                                                <span class="key-label--0">Shift</span><span class="key-label--1">⇧</span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-122 key--rspnsv">

                                            <div class="key-label">
                                                z

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-120 key--rspnsv">

                                            <div class="key-label">
                                                x

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-99 key--rspnsv key-231">

                                            <div class="key-label">
                                                c

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-118 key--rspnsv">

                                            <div class="key-label">
                                                v

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-98 key--rspnsv">

                                            <div class="key-label">
                                                b

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-110 key--rspnsv key-126 key-126-dead">

                                            <div class="key-label">
                                                n

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-109 key--rspnsv">

                                            <div class="key-label">
                                                m

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-44 key--rspnsv key--duo key-60">

                                            <div class="key-label">&lt;</div>

                                            <div class="key-label">
                                                ,

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-46 key--rspnsv key--duo key-62">

                                            <div class="key-label">&gt;</div>

                                            <div class="key-label">
                                                .

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-47 key--rspnsv key--duo key-63">

                                            <div class="key-label">?</div>

                                            <div class="key-label">
                                                /
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-16 key--twoWords key--special key--special-r right" style="flex-basis: 108px">

                                            <div class="key-label">
                                                <span class="key-label--0">⇧</span><span class="key-label--1">Shift</span>
                                            </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-17 key--special key--rspnsv key--special-l left" style="flex-basis: 50px">

                                            <div class="key-label">
                                                Ctrl

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-18 key--special key--rspnsv key--special-l left" style="flex-basis: 50px">

                                            <div class="key-label">
                                                Alt

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-157 key--special key--special-l left" style="flex-basis: 70px">

                                            <div class="key-label">
                                                Cmd

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-32 key--twoWords key--special key--special-l left" style="flex-basis: 336px">

                                            <div class="key-label">
                                                <span class="key-label--0"></span><span class="key-label--1"></span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-157 key--special key--special-r right" style="flex-basis: 70px">
                                            <div class="key-label">
                                                Cmd
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-18 key--special key--rspnsv key--special-r right" style="flex-basis: 50px">
                                            <div class="key-label">
                                                Alt
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-17 key--special key--rspnsv key--special-r right" style="flex-basis: 50px">
                                            <div class="key-label">
                                                Ctrl
                                            </div>
                                        </div>
                                    </div>
                                    <div class="hands js-hands">
                                        <img id="leftHand" class="hand hand--left js-left-hand" src="../images/hands/left-resting-hand.png" />
                                        <img id="rightHand" class="hand hand--right js-right-hand" src="../images/hands/right-resting-hand.png" />
                                    </div>

                                    <div class="clearfix">&nbsp;</div>

                                </div>

                            </div>
                        </div>

                        <div id="animationEditorHindiMangal" class="hindiman" style="display: none; text-align: center; padding-top: 10px">
                            <div class="cell js-keyboard-holder">

                                <div class="keyboard--hands keyboard--hasSettings  keyboard keyboard--a keyboard--c keyboard--full">

                                    <div class="keyboard-row">
                                        <div class="keyboard-key key key--a key-96 key--rspnsv key--duo key-126 key-96-dead">
                                            <div class="key-label">~</div>
                                            <div class="key-label">`</div>
                                            <div class="key-label">ऒ</div>
                                            <div class="key-label">ॊ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-49 key--rspnsv key--duo key-33">
                                            <div class="key-label">!</div>
                                            <div class="key-label">1   </div>
                                            <div class="key-label">ऍ</div>
                                            <div class="key-label">१ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-50 key--rspnsv key--duo key-64">
                                            <div class="key-label">@</div>
                                            <div class="key-label">2  </div>
                                            <div class="key-label">ॅ</div>
                                            <div class="key-label">२ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-51 key--rspnsv key--duo key-35">
                                            <div class="key-label">#</div>
                                            <div class="key-label">3</div>
                                            <div class="key-label">्</div>
                                            <div class="key-label">३  </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-52 key--rspnsv key--duo key-36">
                                            <div class="key-label">$</div>
                                            <div class="key-label">4  </div>
                                            <div class="key-label">्</div>
                                            <div class="key-label">४</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-53 key--rspnsv key--duo key-37">
                                            <div class="key-label">%</div>
                                            <div class="key-label">5   </div>
                                            <div class="key-label">ज्ञ</div>
                                            <div class="key-label">
                                                ५
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-54 key--rspnsv key--duo key-94">
                                            <div class="key-label">^</div>
                                            <div class="key-label">6 </div>
                                            <div class="key-label">त्र</div>
                                            <div class="key-label">
                                                ६
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-55 key--rspnsv key--duo key-38">
                                            <div class="key-label">&amp;</div>
                                            <div class="key-label">7</div>
                                            <div class="key-label">क्ष</div>
                                            <div class="key-label">७  </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-56 key--rspnsv key--duo key-42">
                                            <div class="key-label">*</div>
                                            <div class="key-label">8 </div>
                                            <div class="key-label">श्र</div>
                                            <div class="key-label">८  </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-57 key--rspnsv key--duo key-40 key-170">
                                            <div class="key-label">(</div>
                                            <div class="key-label">9 </div>
                                            <div class="key-label">(</div>
                                            <div class="key-label">९ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-48 key--rspnsv key--duo key-41 key-186">
                                            <div class="key-label">)</div>
                                            <div class="key-label">0 </div>
                                            <div class="key-label">)</div>
                                            <div class="key-label">० </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-45 key--rspnsv key--duo key-95">
                                            <div class="key-label">_</div>
                                            <div class="key-label">- </div>
                                            <div class="key-label">ः</div>
                                            <div class="key-label">_ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-61 key--rspnsv key--duo key-43">
                                            <div class="key-label">+</div>
                                            <div class="key-label">= </div>
                                            <div class="key-label">ऋ</div>
                                            <div class="key-label">ृ  </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-8 key--twoWords key--special key--special-r right" style="flex-basis: 74px">
                                            <div class="key-label" style="padding-left: 25px;">
                                                <span class="key-label--0">Del</span><span class="key-label--1">⌫</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="keyboard-row">
                                        <div class="keyboard-key key key--a key-9 key--twoWords key--special key--special-l left" style="flex-basis: 68px">
                                            <div class="key-label">
                                                <span class="key-label--0">Tab</span><span class="key-label--1">↹</span>
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-113 key--rspnsv key--duo">
                                            <div class="key-label">q</div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">औ</div>
                                            <div class="key-label">ौ</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-119 key--rspnsv key--duo">
                                            <div class="key-label">w </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ऐ</div>
                                            <div class="key-label">ै </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-101 key--rspnsv key--duo">
                                            <div class="key-label">e</div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">आ</div>
                                            <div class="key-label">ा </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-114 key--rspnsv key--duo">
                                            <div class="key-label">r </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ई</div>
                                            <div class="key-label">ी </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-116 key--rspnsv key--duo">
                                            <div class="key-label">t </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ऊ</div>
                                            <div class="key-label">ू</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-121 key--rspnsv key--duo">
                                            <div class="key-label">y </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">भ</div>
                                            <div class="key-label">ब </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-117 key--rspnsv key--duo">
                                            <div class="key-label">u </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ङ</div>

                                            <div class="key-label">ह </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-105 key--rspnsv key--duo">
                                            <div class="key-label">i </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">घ</div>
                                            <div class="key-label">ग </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-111 key--rspnsv key--duo">
                                            <div class="key-label">o  </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ध</div>

                                            <div class="key-label">द </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-112 key--rspnsv key--duo">
                                            <div class="key-label">p </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">झ</div>

                                            <div class="key-label">
                                                ज

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-91 key--rspnsv key--duo key-123">

                                            <div class="key-label">{</div>

                                            <div class="key-label">[ </div>
                                            <div class="key-label">ढ</div>

                                            <div class="key-label">ड</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-93 key--rspnsv key--duo key-125">

                                            <div class="key-label">}</div>

                                            <div class="key-label">] </div>
                                            <div class="key-label">ञ</div>

                                            <div class="key-label">़ </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-92 key--rspnsv key--duo key-124" style="flex-basis: 48px">

                                            <div class="key-label">|</div>

                                            <div class="key-label">\  </div>
                                            <div class="key-label">ऑ</div>

                                            <div class="key-label">ॉ  </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-20 key--twoWords key--special key--special-l left" style="flex-basis: 83px">

                                            <div class="key-label" style="padding-left: 25px;">
                                                <span class="key-label--0">Caps</span><span class="key-label--1">Lock</span><span class="key-label--2">⇪</span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-97 key--rspnsv key--duo">

                                            <div class="key-label">a </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ओ</div>
                                            <div class="key-label">ो  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-115 key--rspnsv key--duo">
                                            <div class="key-label">s </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ए</div>
                                            <div class="key-label">े </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-100 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">d </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">अ</div>
                                            <div class="key-label">़ </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-102 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">f  </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">इ</div>

                                            <div class="key-label">ि </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-103 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">g </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">उ</div>

                                            <div class="key-label">ु</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-104 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">h   </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">फ</div>

                                            <div class="key-label">
                                                प

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-106 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">j  </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ऱ</div>

                                            <div class="key-label">
                                                र

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-107 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">k </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ख</div>

                                            <div class="key-label">क  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-108 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">l </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">थ</div>

                                            <div class="key-label">त </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-59 key--rspnsv key--duo key-58">

                                            <div class="key-label">:</div>

                                            <div class="key-label">;  </div>

                                            <div class="key-label">छ</div>

                                            <div class="key-label">च </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-39 key--rspnsv key--duo key-34">

                                            <div class="key-label">"</div>

                                            <div class="key-label">'  </div>

                                            <div class="key-label">ठ</div>

                                            <div class="key-label">ट </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-13 key--twoWords key--special key--special-r right" style="flex-basis: 83px">

                                            <div class="key-label">
                                                <span class="key-label--0">Enter</span><span class="key-label--1">⏎</span>
                                            </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-16 key--twoWords key--special key--special-l left" style="flex-basis: 108px">

                                            <div class="key-label">
                                                <span class="key-label--0">Shift</span><span class="key-label--1">⇧</span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-122 key--rspnsv key--duo">
                                            <div class="key-label">z   </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ऎ</div>

                                            <div class="key-label">ॆ  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-120 key--rspnsv key--duo">
                                            <div class="key-label">x </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ँ</div>

                                            <div class="key-label">ं </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-99 key--rspnsv key--duo">
                                            <div class="key-label">c </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ण</div>

                                            <div class="key-label">म</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-118 key--rspnsv key--duo">
                                            <div class="key-label">v</div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ऩ</div>

                                            <div class="key-label">न </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-98 key--rspnsv key--duo">
                                            <div class="key-label">b</div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ऴ</div>

                                            <div class="key-label">व  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-110 key--rspnsv key--duo key-126 key-126-dead">
                                            <div class="key-label">n    </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ळ</div>

                                            <div class="key-label">ल </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-109 key--rspnsv key--duo">
                                            <div class="key-label">m </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">श</div>

                                            <div class="key-label">स  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-44 key--rspnsv key--duo key-60">

                                            <div class="key-label">&lt;</div>

                                            <div class="key-label">, </div>

                                            <div class="key-label">ष</div>

                                            <div class="key-label">,</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-46 key--rspnsv key--duo key-62">

                                            <div class="key-label">&gt;</div>

                                            <div class="key-label">.  </div>

                                            <div class="key-label">।</div>

                                            <div class="key-label">. </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-47 key--rspnsv key--duo key-63">

                                            <div class="key-label">?</div>

                                            <div class="key-label">/  </div>

                                            <div class="key-label">य़</div>

                                            <div class="key-label">य </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-16 key--twoWords key--special key--special-r right" style="flex-basis: 108px">

                                            <div class="key-label">
                                                <span class="key-label--0">⇧</span><span class="key-label--1">Shift</span>
                                            </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-17 key--special key--rspnsv key--special-l left" style="flex-basis: 50px">

                                            <div class="key-label">
                                                Ctrl

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-18 key--special key--rspnsv key--special-l left" style="flex-basis: 50px">

                                            <div class="key-label">
                                                Alt

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-157 key--special key--special-l left" style="flex-basis: 70px">

                                            <div class="key-label">
                                                Cmd

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-32 key--twoWords key--special key--special-l left" style="flex-basis: 336px">

                                            <div class="key-label">
                                                <span class="key-label--0"></span><span class="key-label--1"></span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-157 key--special key--special-r right" style="flex-basis: 70px">
                                            <div class="key-label">
                                                Cmd
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-18 key--special key--rspnsv key--special-r right" style="flex-basis: 50px">
                                            <div class="key-label">
                                                Alt
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-17 key--special key--rspnsv key--special-r right" style="flex-basis: 50px">
                                            <div class="key-label">
                                                Ctrl
                                            </div>
                                        </div>
                                    </div>
                                    <div class="hands js-hands">
                                        <img id="mangalleftHand" class="hand hand--left js-left-hand" src="../images/hands/left-resting-hand.png" />
                                        <img id="mangalrightHand" class="hand hand--right js-right-hand" src="../images/hands/right-resting-hand.png" />
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div id="animationEditorHindiKruti" style="display: none; text-align: center; padding-top: 10px">
                            <div class="cell js-keyboard-holder">

                                <div class="keyboard--hands keyboard--hasSettings  keyboard keyboard--a keyboard--c keyboard--full">

                                    <div class="keyboard-row">
                                        <div class="keyboard-key key key--a key-96 key--rspnsv key--duo key-126 key-96-dead">
                                            <div class="key-label">~</div>
                                            <div class="key-label">`</div>
                                            <div class="key-label">ृ</div>
                                            <div class="key-label">्</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-49 key--rspnsv key--duo key-33">
                                            <div class="key-label">!</div>
                                            <div class="key-label">1</div>
                                            <div class="key-label">!</div>
                                            <div class="key-label">१ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-50 key--rspnsv key--duo key-64">
                                            <div class="key-label">@</div>
                                            <div class="key-label">2  </div>
                                            <div class="key-label">/</div>
                                            <div class="key-label">२ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-51 key--rspnsv key--duo key-35">
                                            <div class="key-label">#</div>
                                            <div class="key-label">3</div>
                                            <div class="key-label">रु</div>
                                            <div class="key-label">३  </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-52 key--rspnsv key--duo key-36">
                                            <div class="key-label">$</div>
                                            <div class="key-label">4  </div>
                                            <div class="key-label">+</div>
                                            <div class="key-label">४</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-53 key--rspnsv key--duo key-37">
                                            <div class="key-label">%</div>
                                            <div class="key-label">5   </div>
                                            <div class="key-label">:</div>
                                            <div class="key-label">
                                                ५
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-54 key--rspnsv key--duo key-94">
                                            <div class="key-label">^</div>
                                            <div class="key-label">6 </div>
                                            <div class="key-label">'</div>
                                            <div class="key-label">
                                                ६
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-55 key--rspnsv key--duo key-38">
                                            <div class="key-label">&amp;</div>
                                            <div class="key-label">7</div>
                                            <div class="key-label">—</div>
                                            <div class="key-label">७  </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-56 key--rspnsv key--duo key-42">
                                            <div class="key-label">*</div>
                                            <div class="key-label">8 </div>
                                            <div class="key-label">'</div>
                                            <div class="key-label">८  </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-57 key--rspnsv key--duo key-40 key-170">
                                            <div class="key-label">(</div>
                                            <div class="key-label">9 </div>
                                            <div class="key-label">;</div>
                                            <div class="key-label">९ </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-48 key--rspnsv key--duo key-41 key-186">
                                            <div class="key-label">)</div>
                                            <div class="key-label">0 </div>
                                            <div class="key-label">द्ध</div>
                                            <div class="key-label">० </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-45 key--rspnsv key--duo key-95">
                                            <div class="key-label">_</div>
                                            <div class="key-label">- </div>
                                            <div class="key-label">ऋ</div>
                                            <div class="key-label">. </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-61 key--rspnsv key--duo key-43">
                                            <div class="key-label">+</div>
                                            <div class="key-label">= </div>
                                            <div class="key-label">़</div>
                                            <div class="key-label">त्र </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-8 key--twoWords key--special key--special-r right" style="flex-basis: 74px">
                                            <div class="key-label" style="padding-left: 25px;">
                                                <span class="key-label--0">Del</span><span class="key-label--1">⌫</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="keyboard-row">
                                        <div class="keyboard-key key key--a key-9 key--twoWords key--special key--special-l left" style="flex-basis: 68px">
                                            <div class="key-label">
                                                <span class="key-label--0">Tab</span><span class="key-label--1">↹</span>
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-113 key--rspnsv key--duo">
                                            <div class="key-label">q</div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">फ</div>
                                            <div class="key-label">ु</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-119 key--rspnsv key--duo">
                                            <div class="key-label">w </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ॅ</div>
                                            <div class="key-label">ू</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-101 key--rspnsv key--duo">
                                            <div class="key-label">e</div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">म्</div>
                                            <div class="key-label">म</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-114 key--rspnsv key--duo">
                                            <div class="key-label">r </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">त्</div>
                                            <div class="key-label">त</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-116 key--rspnsv key--duo">
                                            <div class="key-label">t </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ज् </div>
                                            <div class="key-label">ज</div>
                                        </div>
                                        <div class="keyboard-key key key--a key-121 key--rspnsv key--duo">
                                            <div class="key-label">y </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ल्</div>
                                            <div class="key-label">ल</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-117 key--rspnsv key--duo">
                                            <div class="key-label">u </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">न्</div>
                                            <div class="key-label">न</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-105 key--rspnsv key--duo">
                                            <div class="key-label">i </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">प्</div>
                                            <div class="key-label">प</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-111 key--rspnsv key--duo">
                                            <div class="key-label">o  </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">व्</div>

                                            <div class="key-label">व</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-112 key--rspnsv key--duo">
                                            <div class="key-label">p </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">च्</div>

                                            <div class="key-label">
                                                च
                                            </div>
                                        </div>


                                        <div class="keyboard-key key key--a key-91 key--rspnsv key--duo key-123">

                                            <div class="key-label">{</div>

                                            <div class="key-label">[ </div>
                                            <div class="key-label">क्ष</div>

                                            <div class="key-label">ख्</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-93 key--rspnsv key--duo key-125">

                                            <div class="key-label">}</div>

                                            <div class="key-label">] </div>
                                            <div class="key-label">द्व</div>

                                            <div class="key-label">,</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-92 key--rspnsv key--duo key-124" style="flex-basis: 48px">

                                            <div class="key-label">|</div>

                                            <div class="key-label">\  </div>
                                            <div class="key-label">द्य</div>

                                            <div class="key-label">? </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-20 key--twoWords key--special key--special-l left" style="flex-basis: 83px">

                                            <div class="key-label" style="padding-left: 25px;">
                                                <span class="key-label--0">Caps</span><span class="key-label--1">Lock</span><span class="key-label--2">⇪</span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-97 key--rspnsv key--duo">
                                            <div class="key-label">a </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">।</div>
                                            <div class="key-label">ं</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-115 key--rspnsv key--duo">
                                            <div class="key-label">s </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ै</div>
                                            <div class="key-label">े</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-100 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">d </div>
                                            <div class="key-label">&nbsp;</div>

                                            <div class="key-label">क्</div>
                                            <div class="key-label">क</div>
                                        </div>
                                        ​   

                                            <div class="keyboard-key key key--a key-102 key--rspnsv key--rspnsv key--duo">
                                                <div class="key-label">f  </div>
                                                <div class="key-label">&nbsp;</div>
                                                <div class="key-label">थ्</div>

                                                <div class="key-label">ि</div>
                                            </div>

                                        <div class="keyboard-key key key--a key-103 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">g </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ळ</div>

                                            <div class="key-label">ह</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-104 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">h   </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">भ्</div>

                                            <div class="key-label">
                                                ी

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-106 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">j  </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">श्र</div>

                                            <div class="key-label">
                                                र

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-107 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">k </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">ज्ञ</div>

                                            <div class="key-label">ा  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-108 key--rspnsv key--rspnsv key--duo">
                                            <div class="key-label">l </div>
                                            <div class="key-label">&nbsp;</div>
                                            <div class="key-label">स्</div>

                                            <div class="key-label">स </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-59 key--rspnsv key--duo key-58">

                                            <div class="key-label">:</div>

                                            <div class="key-label">;  </div>

                                            <div class="key-label">रू</div>

                                            <div class="key-label">य </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-39 key--rspnsv key--duo key-34">

                                            <div class="key-label">"</div>

                                            <div class="key-label">'  </div>

                                            <div class="key-label">ष्</div>

                                            <div class="key-label">श् </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-13 key--twoWords key--special key--special-r right" style="flex-basis: 83px">

                                            <div class="key-label">
                                                <span class="key-label--0">Enter</span><span class="key-label--1">⏎</span>
                                            </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-16 key--twoWords key--special key--special-l left" style="flex-basis: 108px">

                                            <div class="key-label">
                                                <span class="key-label--0">Shift</span><span class="key-label--1">⇧</span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-122 key--rspnsv key--duo">
                                            <div class="key-label">z   </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">र्</div>

                                            <div class="key-label">्</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-120 key--rspnsv key--duo">
                                            <div class="key-label">x </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ग्</div>

                                            <div class="key-label">ग </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-99 key--rspnsv key--duo">
                                            <div class="key-label">c </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ब्</div>

                                            <div class="key-label">ब </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-118 key--rspnsv key--duo">
                                            <div class="key-label">v</div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ट </div>

                                            <div class="key-label">अ </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-98 key--rspnsv key--duo">
                                            <div class="key-label">b</div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ठ</div>

                                            <div class="key-label">इ  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-110 key--rspnsv key--duo key-126 key-126-dead">
                                            <div class="key-label">n    </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">छ</div>

                                            <div class="key-label">द  </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-109 key--rspnsv key--duo">
                                            <div class="key-label">m </div>
                                            <div class="key-label">&nbsp; </div>
                                            <div class="key-label">ड </div>

                                            <div class="key-label">उ </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-44 key--rspnsv key--duo key-60">

                                            <div class="key-label">&lt;</div>

                                            <div class="key-label">, </div>

                                            <div class="key-label">ढ </div>

                                            <div class="key-label">ए</div>
                                        </div>

                                        <div class="keyboard-key key key--a key-46 key--rspnsv key--duo key-62">

                                            <div class="key-label">&gt;</div>

                                            <div class="key-label">.  </div>

                                            <div class="key-label">झ</div>

                                            <div class="key-label">ण् </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-47 key--rspnsv key--duo key-63">

                                            <div class="key-label">?</div>

                                            <div class="key-label">/  </div>

                                            <div class="key-label">घ् </div>

                                            <div class="key-label">ध् </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-16 key--twoWords key--special key--special-r right" style="flex-basis: 108px">

                                            <div class="key-label">
                                                <span class="key-label--0">⇧</span><span class="key-label--1">Shift</span>
                                            </div>
                                        </div>

                                    </div>

                                    <div class="keyboard-row">

                                        <div class="keyboard-key key key--a key-17 key--special key--rspnsv key--special-l left" style="flex-basis: 50px">

                                            <div class="key-label">
                                                Ctrl

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-18 key--special key--rspnsv key--special-l left" style="flex-basis: 50px">

                                            <div class="key-label">
                                                Alt

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-157 key--special key--special-l left" style="flex-basis: 70px">

                                            <div class="key-label">
                                                Cmd

                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-32 key--twoWords key--special key--special-l left" style="flex-basis: 336px">

                                            <div class="key-label">
                                                <span class="key-label--0"></span><span class="key-label--1"></span>
                                            </div>
                                        </div>

                                        <div class="keyboard-key key key--a key-157 key--special key--special-r right" style="flex-basis: 70px">
                                            <div class="key-label">
                                                Cmd
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-18 key--special key--rspnsv key--special-r right" style="flex-basis: 50px">
                                            <div class="key-label">
                                                Alt
                                            </div>
                                        </div>
                                        <div class="keyboard-key key key--a key-17 key--special key--rspnsv key--special-r right" style="flex-basis: 50px">
                                            <div class="key-label">
                                                Ctrl
                                            </div>
                                        </div>
                                    </div>
                                    <div class="hands js-hands">
                                        <img id="krutileftHand" class="hand hand--left js-left-hand" src="../images/hands/left-resting-hand.png" />
                                        <img id="krutirightHand" class="hand hand--right js-right-hand" src="../images/hands/right-resting-hand.png" />
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div style="text-align: center; padding-top: 10px;">
                            <textarea onmousedown="return false;" id="txtTyping" onscroll="scrollTypingchanged()" onkeyup="onTextChnage(event);" onkeypress="onTextTypingKeyPres(event);" rows="3" columns="70" style="width: 100%; display: none; border-radius: 5px !important; border: 1px solid #999 !important; margin: 0 0 10px 0 !important; font-size: 22px;"
                                placeholder="Type here..." runat="server"></textarea>
                            <textarea onmousedown="return false;" id="txtTyping1" onscroll="scrollTypingchanged()" onkeyup="onTextChnage(event);" onkeypress="onTextTypingKeyPres(event);" rows="3" columns="70" style="width: 100%; display: none; border-radius: 5px !important; border: 1px solid #999 !important; margin: 0 0 10px 0 !important; font-size: 22px;" runat="server"></textarea>
                            <span style="color: green; font-size: 20px; float: left" id="demo"></span>
                            <input type="button" id="btnCheckResult" onclick="checkResult();" style="border: 2px solid #cd926d; height: 35px; font-weight: bold; background: #3a4b60;" value="Check Result" />

                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 movie">
            </div>
            <div class="col-md-9 movie" style="display: none;" id="resultTbl">
                <div class="thumbnail">
                    <div class="caption">
                        <table>
                            <tr style="border: 1px solid">


                                <td style="text-align: center; border: 1px solid; background: powderblue">
                                    <asp:Label ID="lblNetWord" runat="server" Text="Net Word Per Minute"></asp:Label>
                                </td>
                                <td style="text-align: center; border: 1px solid; background: powderblue" colspan="2">
                                    <asp:Label ID="lblGrossWord" runat="server" Text="Gross Word Per Minute"></asp:Label>
                                </td>

                            </tr>
                            <tr style="border: 1px solid">


                                <td style="text-align: center; border: 1px solid">
                                    <span style="text-align: center" id="spanNetWordPM"></span>
                                </td>
                                <td style="text-align: center; border: 1px solid" colspan="2">
                                    <span style="text-align: center" id="spanGrossWordPM"></span>
                                </td>

                            </tr>
                            <tr style="border: 1px solid">
                                <td style="text-align: center; border: 1px solid; background: palegoldenrod">
                                    <asp:Label ID="lblRightWord" runat="server" Text="Number of Right Words"></asp:Label>
                                </td>
                                <td style="text-align: center; border: 1px solid; background: palegoldenrod">
                                    <asp:Label ID="lblWrongWord" runat="server" Text="Number of Wrong Words"></asp:Label>
                                </td>
                                <td style="text-align: center; border: 1px solid; background: palegoldenrod">
                                    <asp:Label ID="lblAccuracy" runat="server" Text="Accuracy"></asp:Label>
                                </td>

                            </tr>
                            <tr style="border: 1px solid">
                                <td style="text-align: center; border: 1px solid">
                                    <span style="text-align: center" id="spnRightWord"></span>
                                </td>
                                <td style="text-align: center; border: 1px solid">
                                    <span style="text-align: center" id="spnWrongWord"></span>
                                </td>
                                <td style="text-align: center; border: 1px solid">
                                    <span style="text-align: center" id="spnAccuracy"></span>
                                </td>

                            </tr>
                        </table>

                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="clear"></div>
    <div class="row" id="MangalContent">
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="row">
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                    <!-- HindiMangalTyping -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="7973542024"
                        data-ad-format="auto"
                        data-full-width-responsive="true"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="thumbnail">
                    <h1 class="h1Class">MANGAL FONT TYPING</h1>
                    <hr />
                    <ul class="b" style="color: #3a4b60">
                        <li>
                            <h3 class="h3Class">Beginner- टाइपिंग सीखने हेतु  अध्याय
                            </h3>
                        </li>
                        <li>
                            <h3 class="h3Class">Advance- टाइपिंग अभ्यास /गति बढ़ाने हेतु  अध्याय
                            </h3>
                        </li>
                    </ul>

                    <h2 class="h2Class">Note:
                    </h2>
                    <hr />
                    <ul class="b" style="color: #000">
                        <li>
                            <h3 class="h3Class">Beginner
                            </h3>
                        </li>
                        <li>1. In beginner chapters, follow the virtual hand illusion given on your screen.</li>
                        <li>2. After pressing any other key, return your fingers to the same position in the middle row.</li>
                        <li>
                            <h3 class="h3Class">Advance
                            </h3>
                        </li>
                        <li>1. In advance chapters, select the time and enter your name to start with your practice. Your result will appear below the box after you complete typing or your time gets over.</li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <iframe style="width: 100%" height="315" src="https://www.youtube.com/embed/m0wd3DLCELo?si=S1rnoNC_RIBhdmkE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
                <div class="thumbnail">
                    <p class="pclass">
                        With the on-going competition in government jobs, it becomes necessary to have some edge over the others. The typing test is a major hurdle in the competitive exams. But scoring good marks in the typing test is not as difficult as it seems. Students can score well if they know how to prepare for it. With good scores, the chance of selection also gets higher.
                    </p>

                    <p class="pclass">
                        Mangal Font Hindi typing test is conducted in many competitive exams. So, students need to excel in this font. Some websites and applications help students in learning this. However, most of the websites have such a complicated interface that the whole experience of learning becomes difficult and tiresome. But Sarkari Selection is an exception to this. The website offers much-needed help to all students. It provides online guidance and a practice tool to learn Mangal font typing for free.
                    </p>

                    <p class="pclass">
                        The interface is easy to understand. Unlike other websites, here you can do typing not only on a computer but on mobile as well. Connecting mobile and keyboard using an OTG cable/device does the perfect job.  On opening the website in the mobile browser, you can begin your practice.
                    </p>


                    <p class="pclass">
                        Sarkari Selection offers you the simplest way to learn Hindi typing. You do not need to install additional software or font while practicing Mangal Font Typing using our website. Just a simple switch in the setting is required, and the website takes care of the rest. 
                    </p>

                    <p class="pclass">
                        This online tool enables you to practice typing 24X7. With consistent practice, both accuracy and typing speed gets better. Moreover, this tool comes with a large number of practice sets and grade-wise chapters. The whole experience of learning becomes way easier with Sarkari Selection.
                    </p>
                    <p class="pclass">
                        Guided tricks are also taught to amplify your typing speed and accuracy. The online tutorial comes with tips on how to place your fingers on the keyboard; how to maintain a comfortable position while typing; and how to make good use of your typing time.
                    </p>
                    <p class="pclass">
                        These features make this website user-friendly. Students get to learn so much in one place only.
                    </p>
                    <p class="pclass">
                        Sarkari Selection aims to help their students at every step during their typing test. To get the best use out of the website, students need to practice consistently under our guided program. Their dedication is surely going to fetch them some good results in the competitive world.
                    </p>
                    <p class="pclass">
                        Do not wait any further. Get your hands on the best typing tutorial and make the best use of your time.
                    </p>

                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="row">
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                    <!-- HindiMangalTyping -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="7973542024"
                        data-ad-format="auto"
                        data-full-width-responsive="true"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="thumbnail">
                    <!-- hindi-mangal-to-krutidev-font-converter -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="5687942429"
                        data-ad-format="auto"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="thumbnail">
                    <h2 class="h2Class">How to learn Hindi Mangal Font Typing Online?
                    </h2>
                    <hr />
                    <p class="pclass">
                        Sarkari Selection presents an extensive typing tool free of any charge to everyone who wants to learn Hindi Mangal Font typing online with speed and accuracy. The tool is prepared with ample research so you do not find any difficulty in learning Mangal font typing online.
                    </p>
                    <p class="pclass">
                        Sarkari Selection Hindi typing online tool is based on the Hindi inscript keyboard layout, which is a standard keyboard layout for all government jobs typing tests. Earlier, when typewriters were used, the government conducted typing tests in Kruti Dev font but now, most government job typing exams like Bank, Railways, SSC, etc. conduct their typing test in Mangal font and Remington/Inscript keyboard layout.
                    </p>
                    <p class="pclass">
                        The basic idea of Hindi typing online using the Sarkari Selection tool is explained below. Use this tutorial with complete efficiency and productivity.
                    </p>
                </div>
                <div class="thumbnail">
                    <h1 class="h2Class">Hindi Mangal Font Typing on Mobile</h1>
                    <hr />
                    <h3 class="h3Class">For a similar experience like computer typing on mobile, you need to get a keyboard and an OTG cable.
                    </h3>
                    <ul class="b" style="color: #000">
                        <li>Connect the keyboard with your mobile via OTG cable.</li>
                        <li>Open the website www.sarkariselection.com on Google Chrome or any other browser.</li>
                        <li>Select Mangal Font typing under the typing section and start practicing anytime anywhere.</li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <h1 class="h2Class">Hindi Mangal Font typing on Computer</h1>
                    <hr />
                    <p class="pclass">
                        Taking one (thing) at a time, we will start with the home row. We suggest you to move to the next chapter only after mastering the first chapter with your intensive practice and drills. Only with regular practice on the previous and new chapters, you will be able to type accurately and quickly.  
                    </p>
                    <p class="pclass">
                        While typing, always remember your aim of learning Hindi typing. We have provided a virtual hand and keyboard on the screen so you DO NOT look at the keyboard again and again.  This virtual hand and an on-screen keyboard will guide you throughout your lessons and it will show you which you have to press with which finger.
                    </p>
                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="row">
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                    <!-- HindiMangalTyping -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="7973542024"
                        data-ad-format="auto"
                        data-full-width-responsive="true"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">

                <div class="thumbnail">
                    <h3 class="h3Class">Position of fingers to learn Mangal font typing:
                    </h3>
                    <hr />
                    <ul class="b" style="color: #000">
                        <li>The middle row of alphabets is known as the Home row. This is the row where you will place the fingers of both hands. Place your left-hand fingers on  ो े ् ि keys (ASDF) and right-hand fingers on र  क त  च   keys(JKL;). After pressing any other key on the keyboard, return to the home row position.</li>
                        <li>These 8 keys are the base keys. Without looking at them you can identify these keys with the help of the raised bars on ि (F) and र (J) key.</li>
                        <li>Curve your fingers to set your fingers on the home row position.</li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <h3 class="h3Class">Maintain a comfortable posture for efficient Inscript typing online:</h3>
                    <hr />
                    <ul class="b">
                        <li>Learning Hindi Typing is a time-consuming activity. So, all beginners should maintain an erect posture while typing. Sit with your back straight.
                        </li>
                        <li>Keep your elbows on a 90-degree angle.
                        </li>
                        <li>Keep your arm, shoulder and wrist relaxed. Muscles should not be stressed.
                        </li>
                        <li>Keep your arm, shoulder and wrist relaxed. Muscles should not be stressed.
                        </li>
                        <li>Make sure you do not have long nails as it will not let you press the keys smoothly.
                        </li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <h3 class="h3Class">Keyboard Arrangement to learn Mangal font typing online
                    </h3>
                    <hr />
                    <ul class="b">
                        <li>On your screen, you will notice that there is color animation. This animation is made for you to better understand which key is to be used for a particular key. Blue means the key you have to press and the wrong key pressed is shown in red color. This animation will help you slide your fingers across correct keys.
                        </li>
                        <li>Always type with all fingers and keep your eyes on the computer or mobile screen. Not on the keyboard.</li>
                        <li>Use your thumb to press the space bar/key.
                        </li>
                        <li>Use baby fingers to press shift keys.
                        </li>
                    </ul>

                </div>
                <div class="thumbnail">
                    <p class="pclass">
                        Note: It will be a little difficult for you to type with baby finger and ring finger in the initial phase, but with constant practice, the muscle will gain strength and run smoothly.
                    </p>
                </div>
                <div class="thumbnail">
                    <h3 class="h3Class">Sarkari Selection tips on learning Mangal Font typing
                    </h3>
                    <hr />
                    <ul class="b">
                        <li>At the beginning of learning Hindi typing online, focus more on accuracy and less on speed. Once you meet the accuracy of above 95 on all chapters which will help you to make great finger memory of keyboard layout and then focus on improving your speed.</li>
                        <li>Try to maintain even stroke speed for typing that make good typing habit in the long-term.</li>
                        <li>Take enough breaks to relax your body, eyes, and mind to increase your productivity and learning potential.
                        </li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <p class="pclass">
                        We wish you good luck on your journey! Don’t forget, consistency is the key to become successful. Practice every day for at least 30 minutes to let the learning sink in.
                    </p>
                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <!-- HindiMangalTyping -->
                <ins class="adsbygoogle"
                    style="display: block"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="7973542024"
                    data-ad-format="auto"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
            </div>
        </div>
    </div>
    <div class="row" id="KrutiDevContent">
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="row">
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                    <!-- HindiKrutiDevTyping -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="2338071964"
                        data-ad-format="auto"
                        data-full-width-responsive="true"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>
        </div>
        <div class="col-md-12 col-sm-12">
            <div class="col-md-12 movie">
                <div class="thumbnail">
                    <h1 class="h1Class">KRUTI DEV FONT TYPING</h1>
                    <hr />
                    <ul class="b" style="color: #3a4b60">
                        <li>
                            <h3 class="h3Class">Beginner- टाइपिंग सीखने हेतु  अध्याय
                            </h3>
                        </li>
                        <li>
                            <h3 class="h3Class">Advance- टाइपिंग अभ्यास /गति बढ़ाने हेतु  अध्याय
                            </h3>
                        </li>
                    </ul>
                    <h2 class="h2Class">Note:
                    </h2>
                    <hr />
                    <ul class="b" style="color: #000">
                        <li>
                            <h3 class="h3Class">Beginner
                            </h3>
                        </li>
                        <li>1. In beginner chapters, follow the virtual hand illusion given on your screen.</li>
                        <li>2. After pressing any other key, return your fingers to the same position in the middle row.</li>
                        <li>
                            <h3 class="h3Class">Advance
                            </h3>
                        </li>
                        <li>1. In advance chapters, select the time and enter your name to start with your practice. Your result will appear below the box after you complete typing or your time gets over.</li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <iframe width="100%" height="315" src="https://www.youtube.com/embed/m0wd3DLCELo?si=S1rnoNC_RIBhdmkE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
                <div class="thumbnail">
                    <p class="pclass">
                        Every student aspires to secure a prestigious job. During the process, many hurdles come in his or her way. One of them is a typing test. It is one of the compulsory tests in many government exams such as SSC, Bank, Railways, etc., which a student needs to pass with good scores.
                    </p>

                    <p class="pclass">
                        In general, Hindi typing is considered slightly difficult than English typing. But it is a well-known fact that practice can make any difficult thing turn easy. Our website, Sarkari Selection, is aimed to help out students in their preparation of Hindi Typing. The website provides free guidance and a practice tool to learn and hone Hindi Kruti Dev Font Typing skills. The regular use of our practice tool increases the typing speed as well as accuracy.
                    </p>

                    <p class="pclass">
                        Another good feature of this tool is that it can be used on mobile. It is a unique feature that we provide on our website with no money charged. For that, a student needs to connect a keyboard and a mobile using an OTG cable/device. The next step is to open the website in a mobile browser and start practicing. Can anything be easier and better than this?
                    </p>

                    <p class="pclass">
                        Moreover, students do not need to install any other software or font.  The website is designed in such a manner that it automatically makes you practice in the desired Kruti Dev Font without the need of any additional resource. 
                    </p>
                    <p class="pclass">
                        All the chapters are specifically formatted to make the learning of Kruti Dev Font typing a smooth process. The chapters provide one-on-one guidance and prepare students for competitive exams. With each passing lesson, students get better in terms of speed and accuracy.
                    </p>
                    <p class="pclass">
                        Typing is a necessary skill and Sarkari Selection ensures that students get to learn this skill in the easiest way possible under the limited resources. This tool is a one-stop solution. It can be used anytime and anywhere. There are ample exercises available that students can practice.
                    </p>
                    <p class="pclass">
                        It is a platform that only not provides interactive training but also gives simple tips and tricks that help students to do well in the upcoming typing exams. The website is fast, secured, and easy-to-use. It focuses on bringing excellence in typing. The tool consistently monitors students’ progress. It registers their speed and accuracy. So, no matter what your current typing speed is, this website encourages you to move to the next level. All a student needs to do is, follow all the instructions carefully and practice diligently. Constant practice is the key to success- there is no shortcut for that!
                    </p>
                </div>
            </div>
        </div>
        <div class="col-sm-12 col-xs-12 movie">
            <div class="col-md-3 movie">
                <div class="row">
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                    <!-- HindiKrutiDevTyping -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="2338071964"
                        data-ad-format="auto"
                        data-full-width-responsive="true"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>
            <div class="col-md-12 movie">
                <div class="thumbnail">
                    <h2 class="h2Class">How to learn Hindi Kruti Dev Font Typing Online?
                    </h2>
                    <hr />
                    <p class="pclass">
                        Sarkari Selection presents an extensive typing tool free of any charge to everyone who wants to learn Kruti Dev Font typing online with speed and accuracy. The tool is prepared with ample research so you do not find any difficulty in learning Kruti Dev typing online.
                    </p>
                    <p class="pclass">
                        Sarkari Selection Hindi typing online tool is based on the Hindi Kruti Dev Font keyboard layout, which is a standard keyboard layout for all government jobs typing tests. Earlier, when typewriters were used, the government conducted typing tests in Kruti Dev font but now, most government job typing exams like Bank, Railways, SSC, etc. conduct their typing test in Kruti Dev font keyboard layout.
                    </p>
                    <p class="pclass">
                        The basic idea of Hindi typing online using the Sarkari Selection tool is explained below. Use this tutorial with complete efficiency and productivity.
                    </p>
                </div>
                <div class="thumbnail">
                    <h2 class="h2Class">Hindi Kruti Dev Font Typing on Mobile</h2>
                    <hr />
                    <h3 class="h3Class">For a similar experience like computer typing on mobile, you need to get a keyboard and an OTG cable.
                    </h3>
                    <ul class="b" style="color: #000">
                        <li>Connect the keyboard with your mobile via OTG cable.</li>
                        <li>Open the website www.sarkariselection.com on Google Chrome or any other browser.</li>
                        <li>Select Kruti Dev font typing under the typing section and start practicing anytime anywhere.</li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <h1 class="h2Class">Kruti Dev Font typing on Computer</h1>
                    <hr />
                    <p class="pclass">
                        Taking one (thing) at a time, we will start with the home row. We suggest you to move to the next chapter only after mastering the first chapter with your intensive practice and drills. Only with regular practice on the previous and new chapters, you will be able to type accurately and quickly.  
                    </p>
                    <p class="pclass">
                        While typing, always remember your aim of learning Hindi typing. We have provided a virtual hand and keyboard on the screen so you DO NOT look at the keyboard again and again.  This virtual hand and an on-screen keyboard will guide you throughout your lessons and it will show you which you have to press with which finger.
                    </p>
                </div>
            </div>
        </div>
        <div class="col-sm-12 col-xs-12 movie">
            <div class="col-md-3 movie">
                <div class="row">
                    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                    <!-- HindiKrutiDevTyping -->
                    <ins class="adsbygoogle"
                        style="display: block"
                        data-ad-client="ca-pub-5814595200891946"
                        data-ad-slot="2338071964"
                        data-ad-format="auto"
                        data-full-width-responsive="true"></ins>
                    <script>
                        (adsbygoogle = window.adsbygoogle || []).push({});
                    </script>
                </div>
            </div>
            <div class="col-md-12 movie">
                <div class="thumbnail">
                    <h3 class="h3Class">Position of fingers to learn Kruti Dev Font typing:
                    </h3>
                    <hr />
                    <ul class="b" style="color: #000">
                        <li>The middle row of alphabets is known as the Home row. This is the row where you will place the fingers of both hands. Place your left-hand fingers on kruti (ASDF) ं े क ​ि and right-hand fingers on kruti (JKL;) र ा स य. After pressing any other key on the keyboard, return to the home row position.</li>
                        <li>These 8 keys are the base keys. Without looking at them you can identify these keys with the help of the raised bars on ि (F) and र (J) key.</li>
                        <li>Curve your fingers to set your fingers on the home row position.</li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <h3 class="h3Class">Maintain a comfortable posture for efficient Kruti Dev Font typing online:</h3>
                    <hr />
                    <ul class="b">
                        <li>Learning Hindi Typing is a time-consuming activity. So, all beginners should maintain an erect posture while typing. Sit with your back straight.
                        </li>
                        <li>Keep your elbows on a 90-degree angle.
                        </li>
                        <li>Keep your arm, shoulder and wrist relaxed. Muscles should not be stressed.
                        </li>
                        <li>Keep your arm, shoulder and wrist relaxed. Muscles should not be stressed.
                        </li>
                        <li>Make sure you do not have long nails as it will not let you press the keys smoothly.
                        </li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <h3 class="h3Class">Keyboard Arrangement to learn Kruti Dev Font typing online
                    </h3>
                    <hr />
                    <ul class="b">
                        <li>On your screen, you will notice that there is color animation. This animation is made for you to better understand which key is to be used for a particular key. Blue means the key you have to press and the wrong key pressed is shown in red color. This animation will help you slide your fingers across correct keys.
                        </li>
                        <li>Always type with all fingers and keep your eyes on the computer or mobile screen. Not on the keyboard.</li>
                        <li>Use your thumb to press the space bar/key.
                        </li>
                        <li>Use baby fingers to press shift keys.
                        </li>
                    </ul>

                </div>
                <div class="thumbnail">
                    <p class="pclass">
                        Note: It will be a little difficult for you to type with baby finger and ring finger in the initial phase, but with constant practice, the muscle will gain strength and run smoothly.
                    </p>
                </div>
                <div class="thumbnail">
                    <h3 class="h3Class">Sarkari Selection tips on learning Kruti Dev Font typing
                    </h3>
                    <hr />
                    <ul class="b">
                        <li>At the beginning of learning Hindi typing online, focus more on accuracy and less on speed. Once you meet the accuracy of above 95 on all chapters which will help you to make great finger memory of keyboard layout and then focus on improving your speed.</li>
                        <li>Try to maintain even stroke speed for typing that make good typing habit in the long-term.</li>
                        <li>Take enough breaks to relax your body, eyes, and mind to increase your productivity and learning potential.
                        </li>
                    </ul>
                </div>
                <div class="thumbnail">
                    <p class="pclass">
                        We wish you good luck on your journey! Don’t forget, consistency is the key to become successful. Practice every day for at least 30 minutes to let the learning sink in.
                    </p>
                </div>
            </div>
        </div>
    </div>
    <div class="row" id="EnglishContent">
        <div class="col-md-12 movie">
            <div class="thumbnail">
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                <!-- English-Typing-Test6 -->
                <ins class="adsbygoogle"
                    style="display: block"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="3328424272"
                    data-ad-format="auto"
                    data-full-width-responsive="true"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
            </div>
        </div>
        <div class="col-md-12 movie">
            <div class="thumbnail">
                <h1 class="h1Class">English Typing Test</h1>
                <hr />
                <ul class="b" style="color: #3a4b60">
                    <li>
                        <h3 class="h3Class">Beginner- Chapters to Learn English Typing.
                        </h3>
                    </li>
                    <li>
                        <h3 class="h3Class">Advance - Chapters to increase English Typing Speed.
                        </h3>
                    </li>
                </ul>
                <h2 class="h2Class">Note:
                </h2>
                <hr />
                <ul class="b" style="color: #000">
                    <li>
                        <h3 class="h3Class">Beginner
                        </h3>
                    </li>
                    <li>1. In beginner chapters, follow the virtual hand illusion given on your screen.</li>
                    <li>2. After pressing any other key, return your fingers to the same position in the middle row.</li>
                    <li>
                        <h3 class="h3Class">Advance
                        </h3>
                    </li>
                    <li>1. In advance chapters, select the time and enter your name to start with your practice. Your result will appear below the box after you complete typing or your time gets over.</li>
                </ul>
            </div>
            <div class="thumbnail">
                <iframe style="width: 100%" height="315" src="https://www.youtube.com/embed/m0wd3DLCELo?si=S1rnoNC_RIBhdmkE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <div class="thumbnail">
                <p class="pclass">
                    Welcome to Sarkari Selection, one of the leading websites where you can learn English typing and Hindi typing without paying a single penny. If you are a learner, a government job aspirant and want to practice typing, this is the best platform for you. Instead of using your sight, Sarkari Selection provides you with the ability to use your muscle memory to find the keys quickly, and just like a piano player, you can play with your fingers on the keyboard. The typing tutor significantly improves the typing speed and eliminates errors. We make sure that typing tutor makes you more productive and it becomes a skill worth learning. 
                </p>
                <p class="pclass">
                    On Sarkari Selection, you get a free and comprehensive English typing tutor and Hindi typing tutor made with intensive and ample research so that you can learn typing with quickly and with accuracy. This website aims towards excellence, and you will find that commitment in the typing tool. The typing tutor on this website is designed with the utmost care so that users do not find it difficult to learn online typing or computer typing on mobile. Simply by connecting your mobile and the keyboard with an OTG cable/device, you can start the computer like typing on mobile.
                </p>
                <p class="pclass">
                    For learners who want to practice typing and improve English typing skills, this is the best, simplest, and quick way to learn typing. Here, you do not need to register yourself to practice English or Hindi typing. Just visit the website and start practicing. Here you will find the basic idea behind the typing tool design so you can use this tutor with efficiency and productivity. Simply follow the given instructions/guidelines to learn English Typing Test Online.
                </p>
                <p class="pclass">
                    We recommend you to track your improvement daily. By this, you can compare your current typing speed and accuracy with your past result and develop your typing skills faster.
                </p>
            </div>
        </div>
        <div class="col-md-12 movie">
            <div class="thumbnail">
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5814595200891946" crossorigin="anonymous"></script>
                <!-- English-Typing-Test5 -->
                <ins class="adsbygoogle"
                    style="display: block"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="7459240971"
                    data-ad-format="auto"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
            </div>
        </div>
        <div class="col-md-12 movie">
            <div class="thumbnail">
                <h2 class="h2Class">How to learn English Typing Online?
                </h2>
                <hr />
                <p class="pclass">
                    Sarkari Selection presents an extensive typing tool free of any charge to everyone who wants to learn English Typing online with speed and accuracy. The tool is prepared with ample research so you do not find any difficulty in learning English Typing online.
                </p>
                <p class="pclass">
                    Sarkari Selection English Typing online tool is based on the English Font Typing keyboard layout, which is a standard keyboard layout for all government jobs typing tests. Now, most government job typing exams like BANK, RAILWAYS, SSC, UPSC, POLICE, ARMY etc. conduct their typing test in English Font keyboard layout.
                </p>
                <p class="pclass">
                    The basic idea of English Typing online using the Sarkari Selection tool is explained below. Use this tutorial with complete efficiency and productivity.
                </p>
            </div>
            <div class="thumbnail">
                <h2 class="h2Class">English Typing on Mobile</h2>
                <hr />
                <h3 class="h3Class">For a similar experience like computer typing on mobile, you need to get a keyboard and an OTG cable.</h3>

                <ul class="b" style="color: #000">
                    <li>Connect the keyboard with your mobile via OTG cable.</li>
                    <li>Open the website www.sarkariselection.com on Google Chrome or any other browser.</li>
                    <li>Select English Typing under the typing section and start practicing anytime anywhere.</li>
                </ul>
            </div>
            <div class="thumbnail">
                <h2 class="h2Class">English Typing on Computer
                </h2>
                <hr />
                <p class="pclass">
                    Taking one (thing) at a time, we will start with the home row. We suggest you to move to the next chapter only after mastering the first chapter with your intensive practice and drills. Only with regular practice on the previous and new chapters, you will be able to type accurately and quickly.
                </p>
                <p class="pclass">
                    While typing, always remember your aim of learning English typing. We have provided a virtual hand and keyboard on the screen so you DO NOT look at the keyboard again and again.  This virtual hand and an on-screen keyboard will guide you throughout your lessons and it will show you which you have to press with which finger.
                </p>
            </div>
        </div>


        <div class="col-md-12 movie">
            <div class="thumbnail">
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                <ins class="adsbygoogle"
                    style="display: block; text-align: center;"
                    data-ad-layout="in-article"
                    data-ad-format="fluid"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="2779976971"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                <ins class="adsbygoogle"
                    style="display: block; text-align: center;"
                    data-ad-layout="in-article"
                    data-ad-format="fluid"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="2590057674"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                <!-- English-Typing-Test5 -->
                <ins class="adsbygoogle"
                    style="display: block"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="7459240971"
                    data-ad-format="auto"
                    data-full-width-responsive="true"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
            </div>
        </div>
        <div class="col-md-12 movie">
            <div class="thumbnail">
                <h3 class="h3Class">Position of fingers to learn English Typing</h3>
                <hr />
                <ul class="b">
                    <li>The middle row of alphabets is known as the Home row. This is the row where you will place the fingers of both hands. Place your left-hand fingers on  keys A S D F and right-hand fingers on keys J K L ;. After pressing any other key on the keyboard, return to the home row position.
                    </li>
                    <li>These 8 keys are the base keys. Without looking at them you can identify these keys with the help of the raised bars on F and J key.
                    </li>
                    <li>Curve your fingers to set your fingers on the home row position.
                    </li>
                </ul>
            </div>
            <div class="thumbnail">
                <h3 class="h3Class">Maintain a comfortable posture for efficient English Typing online
                </h3>
                <hr />
                <ul class="b">
                    <li>Learning English Font Typing is a time-consuming activity. So, all beginners should maintain an erect posture while typing. Sit with your back straight.
                    </li>
                    <li>Keep your elbows on a 90-degree angle.</li>
                    <li>Your Elbow must be maintained on the right angle.
                    </li>
                    <li>Keep your arm, shoulder and wrist relaxed. Muscles should not be stressed.
                    </li>
                    <li>Make sure you do not have long nails as it will not let you press the keys smoothly.
                    </li>
                </ul>
            </div>
            <div class="thumbnail">
                <h3 class="h3Class">Keyboard Arrangement to learn English Typing
                </h3>
                <hr />
                <ul class="b">
                    <li>On your screen, you will notice that there is color animation. This animation is made for you to better understand which key is to be used for a particular key. Blue means the key you have to press and the wrong key pressed is shown in red color. This animation will help you slide your fingers across correct keys.</li>
                    <li>For example, WSX keys have similar colour Scheme which means these keys would be press with the help of the same finger in this case Ring Finger.
                    </li>
                    <li>Always type with all fingers and keep your eyes on the computer or mobile screen. Not on the keyboard.
                    </li>
                    <li>Use your thumb to press the space bar/key.
                    </li>
                    <li>Use baby fingers to press shift keys.
                    </li>
                </ul>

            </div>
            <div class="thumbnail">
                <p class="pclass">
                    Note: It will be a little difficult for you to type with baby finger and ring finger in the initial phase, but with constant practice, the muscle will gain strength and run smoothly.
                </p>
            </div>
            <div class="thumbnail">
                <h3 class="h3Class">Sarkari Selection tips on learning English Typing
                </h3>
                <hr />
                <ul class="b" style="">
                    <li>At the beginning of learning English Font Typing online, focus more on accuracy and less on speed. Once you meet the accuracy of above 95 on all chapters which will help you to make great finger memory of keyboard layout and then focus on improving your speed.</li>
                    <li>Try to maintain even stroke speed for typing that make good typing habit in the long-term.
                    </li>
                    <li>With constant patience, consistency, and enthusiasm, you will type with great speed and accuracy.
                    </li>
                    <li>Take enough breaks to relax your body, eyes, and mind to increase your productivity and learning potential.
                    </li>
                </ul>
            </div>
            <div class="thumbnail">
                <p class="pclass">
                    We wish you good luck on your journey! Don’t forget, consistency is the key to become successful. Practice every day for at least 30 minutes to let the learning sink in.
                </p>
            </div>
        </div>
        <div class="col-md-12 movie">
            <div class="thumbnail">
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                <!-- English-Typing-Test2 -->
                <ins class="adsbygoogle"
                    style="display: block"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="3603756448"
                    data-ad-format="auto"
                    data-full-width-responsive="true"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
                <ins class="adsbygoogle"
                    style="display: block; text-align: center;"
                    data-ad-layout="in-article"
                    data-ad-format="fluid"
                    data-ad-client="ca-pub-5814595200891946"
                    data-ad-slot="5848993442"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
            </div>
        </div>
    </div>
</asp:Content>
