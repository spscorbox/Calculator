/*!
 This file is part of DecSoft App Builder.
 Visit our website for license information.
 Copyright ©2022 DecSoft Utils. All rights reserved.
 Visit our website at: https://www.decsoftutils.com
 */

Vue.config.silent = false;
Vue.config.devtools = true;
Vue.config.performance = false;

window.appFrames = {};


Vue.component("dialog1", function (resolve, reject) {
  jQuery.get("app/views/html/dialog1.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "dialog1",
          size: "xl",
          classes: "",
          event: null
        };
      },
      mounted: function () {
        var
          self = this;
        $("#dialog1").on("show.bs.modal", function () {
          var
            view = self,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = null;
          app.internal.activeDialog = self;
          app._setViewEvents(self);

        });
        $("#dialog1").on("hidden.bs.modal", function () {
          var
            view = self,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = null;
          app.internal.activeDialog = app._getActiveDialog();

        });
      },
      methods: {
        show: function () {
          $("#" + this.name).modal({backdrop: "static", keyboard: false});
        },
        hide: function () {
          $("#" + this.name).modal("hide");
        },
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});

window.appViews = {};

window.appViews.vwMain = Vue.component("vwMain", function (resolve, reject) {
  jQuery.get("app/views/html/vwMain.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwMain",
          classes: "",
          transitionName: "",
          transitionMode: "in-out",
          inAnimation: "fadeInLeft",
          outAnimation: "fadeOutLeft",
          event: null,
          headerContainer: {
            name: "headerContainer",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },

          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwMain"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwMain"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },

          lblDashboard: {
            name: "lblDashboard",
            classes: "",
            input: "",
            title: "",
            text: "Dashboard",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },

          lblCalculator: {
            name: "lblCalculator",
            classes: "",
            input: "",
            title: "",
            text: "Calculator",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },

          imgCalculator: {
            name: "imgCalculator",
            image: "app/images/mnuCalculator.png",
            classes: "menu-button",
            title: "",
            tabIndex: 2,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwMain"].imgCalculator;
                self.event = event;


//app.showAlert('You press the image push control with name: ' + self.name);

//app.showView('vwCalculator');
app.replaceView('vwCalculator');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },

          imgDashboard: {
            name: "imgDashboard",
            image: "app/images/mnuDashboard.png",
            classes: "menu-button",
            title: "",
            tabIndex: 1,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwMain"].imgDashboard;
                self.event = event;


//app.showView('mainView');
//app.showAlert('You press the image push control with name: ' + self.name);

/*
if(app.store.varOpenBy === 0){
     //app.showView('vwDashboard');
     app.replaceView('vwDashboard');}
else{
     Website2APK.openExternal("https://dasbor.supracor.co.id/");}
*/

app.replaceView('vwDashboard');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },

          lblVersion: {
            name: "lblVersion",
            classes: "",
            input: "",
            title: "",
            text: "Version",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },

        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
//Remove History Browser
//app.RemoveHistoryBrowser();
//window.location.replace("/app/views/html/vwMain.html");


app.DisableBackButton();


var varUrl = window.location.href; // + '!app';
//app.showToast(varUrl);
//pos = app.strSearch(varUrl, '!app');


if(app.strSearch(app.lowerCase(varUrl), '!app') > 0 || app.strSearch(app.lowerCase(varUrl), '!appadmin') > 0){
     app.setVar('varOpenBy', 1);}  //OPEN BY APK
else{
     app.setVar('varOpenBy', 0);}  //OPEN BY BROWSER


if(app.strSearch(app.lowerCase(varUrl), '!appadmin') > 0){
     views.vwMain.imgDashboard.hidden = false;
     views.vwMain.lblDashboard.hidden = false;}
else{
     views.vwMain.imgDashboard.hidden = true;
     views.vwMain.lblDashboard.hidden = true;}


//app.showToast(app.store.varOpenBy);

views.vwMain.lblVersion.text = 'v' + app.version
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});

window.appViews.vwDashboard = Vue.component("vwDashboard", function (resolve, reject) {
  jQuery.get("app/views/html/vwDashboard.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwDashboard",
          classes: "",
          transitionName: "",
          transitionMode: "in-out",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboard"].headerBackButton;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "headerBackButton" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List

//app.showView('vwMain');
app.replaceView('vwMain');

//window.location = '/'            //GO TO HOME

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: true,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboard"].headerHomeButton;
                self.event = event;


app.showSidebar();
//app.showView('mainView');


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboard"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboard"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblTotalTonnage: {
            name: "lblTotalTonnage",
            classes: "",
            input: "",
            title: "",
            text: "Total Tonnage",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblDailyTonnage: {
            name: "lblDailyTonnage",
            classes: "",
            input: "",
            title: "",
            text: "Daily Tonnage",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblSales: {
            name: "lblSales",
            classes: "",
            input: "",
            title: "",
            text: "Sales Tonnage",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          imgTotalTonnage: {
            name: "imgTotalTonnage",
            image: "app/images/mnuDashboardTotalTonnage.png",
            classes: "",
            title: "",
            tabIndex: 3,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboard"].imgTotalTonnage;
                self.event = event;


//app.showAlert('You press the image push control with name: ' + self.name);

//alert(views.vwCalculatorBox.name);
app.setVar('varNextViewName', 'vwDashboardTotalTonnage');
//app.showToast(app.store.varNextViewName);
//app.setVar('varNextViewName', views.vwCalculatorBox.name);
//app.showToast(app.store.varNextViewName);


//app.showView('vwDashboardTotalTonnage');
app.replaceView('vwDashboardTotalTonnage');


//KADANG BISA / KADANG TIDAK
//views.vwCalculatorBox.inAnimation = app.inAnimation.fadeIn;
//views.vwCalculatorBox.outAnimation = app.inAnimation.fadeOut;

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          imgSalesTonnage: {
            name: "imgSalesTonnage",
            image: "app/images/mnuDashboardSalesTonnage.png",
            classes: "",
            title: "",
            tabIndex: 5,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboard"].imgSalesTonnage;
                self.event = event;


//app.showAlert('You press the image push control with name: ' + self.name);


//app.showView('vwDashboardSalesTonnage');
app.replaceView('vwDashboardSalesTonnage');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          imgDailyTonnage: {
            name: "imgDailyTonnage",
            image: "app/images/mnuDashboardDailyTonnage.png",
            classes: "",
            title: "",
            tabIndex: 4,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboard"].imgDailyTonnage;
                self.event = event;


//app.showAlert('You press the image push control with name: ' + self.name);


//app.showView('vwDashboardDailyTonnage');
app.replaceView('vwDashboardDailyTonnage');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblVersion: {
            name: "lblVersion",
            classes: "",
            input: "",
            title: "",
            text: "Version",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);

// Place here the Javascript code to be executed in the "Show" event of the "vwDashboard" app view
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List

//Disable back button
app.DisableBackButton();


//Remove History Browser
app.RemoveHistoryBrowser();


views.vwDashboard.lblVersion.text = 'v' + app.version
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwDashboardTotalTonnage = Vue.component("vwDashboardTotalTonnage", function (resolve, reject) {
  jQuery.get("app/views/html/vwDashboardTotalTonnage.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwDashboardTotalTonnage",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardTotalTonnage"].headerBackButton;
                self.event = event;

//app.showView('vwDashboard');
app.replaceView('vwDashboard');

//window.location = '/'            //GO TO HOME

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardTotalTonnage"].headerHomeButton;
                self.event = event;

app.showSidebar();
//app.showView('mainView');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardTotalTonnage"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardTotalTonnage"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          html1: {
            name: "html1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardTotalTonnage"].html1;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardTotalTonnage"].html1;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUpdate: {
            name: "lblUpdate",
            classes: "",
            input: "",
            title: "",
            text: "2025-07-10 16:30:42",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
//Disable back button
app.DisableBackButton();


//Remove History Browser
app.RemoveHistoryBrowser();


app.sidebar.items[0].disabled = true;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.light;
app.sidebar.items[1].disabled = false;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.info;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


var totalColumnChart = new CanvasJS.Chart("total-tonnage",
                                          {animationEnabled: true,
                                            backgroundColor: "transparent",
                                            theme: "theme2",
                                            title: {text: "1,454.92 Ton"},
                                            axisX: {labelFontSize: 14,valueFormatString: "MMM",interval: 1,intervalType: "month"},
                                            axisY: {labelFontSize: 14,interval: 1000,prefix: "",minimum: 0,maximum: 7000},
                                            toolTip: {borderThickness: 0, cornerRadius: 0 ,shared: true},
                                            legend: {cursor: "pointer",itemclick: toggleDataSeries},
                                            data: [{type: "column",
                                                    /*
                                                    name: "2021",*/
                                                    name: "2024",
                                                    showInLegend: true,
                                                    xValueFormatString: "MMM",
                                                    yValueFormatString: "#,##0.##",
                                                    color: "Orange",
                                                    /*
                                                    dataPoints: [{x: new Date(2022, 0), y: 1000.00},
                                                                 {x: new Date(2022, 1), y: 1000.00},
                                                                 {x: new Date(2022, 2), y: 1000.00},
                                                                 {x: new Date(2022, 3), y: 1000.00},
                                                                 {x: new Date(2022, 4), y: 1000.00},
                                                                 {x: new Date(2022, 5), y: 1000.00},
                                                                 {x: new Date(2022, 6), y: 1000.00},
                                                                 {x: new Date(2022, 7), y: 1000.00},
                                                                 {x: new Date(2022, 8), y: 1000.00},
                                                                 {x: new Date(2022, 9), y: 1000.00},
                                                                 {x: new Date(2022, 10), y: 1000.00},
                                                                 {x: new Date(2022, 11), y: 1000.00}]*/
                                                    dataPoints: [{x: new Date(2025, 0), y: 2502.1}, {x: new Date(2025, 1), y: 2292.27}, {x: new Date(2025, 2), y: 3052.62}, {x: new Date(2025, 3), y: 2360.64}, {x: new Date(2025, 4), y: 3169.55}, {x: new Date(2025, 5), y: 2998.03}, {x: new Date(2025, 6), y: 3304.75}, {x: new Date(2025, 7), y: 2992.9}, {x: new Date(2025, 8), y: 3359.7}, {x: new Date(2025, 9), y: 3409.11}, {x: new Date(2025, 10), y: 3216.58}, {x: new Date(2025, 11), y: 3099.36}]
                                                    },
                                                    {type: "line",
                                                     name: "Target",
                                                     showInLegend: true,
                                                     yValueFormatString: "#,##0.##",
                                                     color: "Red",
                                                     /*
                                                     dataPoints: [{x: new Date(2022, 0), y: 2000},
                                                                  {x: new Date(2022, 1), y: 2000},
                                                                  {x: new Date(2022, 2), y: 2000},
                                                                  {x: new Date(2022, 3), y: 2000},
                                                                  {x: new Date(2022, 4), y: 2000},
                                                                  {x: new Date(2022, 5), y: 2000},
                                                                  {x: new Date(2022, 6), y: 2000},
                                                                  {x: new Date(2022, 7), y: 2000},
                                                                  {x: new Date(2022, 8), y: 2000},
                                                                  {x: new Date(2022, 9), y: 2000},
                                                                  {x: new Date(2022, 10), y: 2000},
                                                                  {x: new Date(2022, 11), y: 2000}]*/
                                                     dataPoints: [{x: new Date(2025, 0), y: 6480}, {x: new Date(2025, 1), y: 6480}, {x: new Date(2025, 2), y: 6480}, {x: new Date(2025, 3), y: 6480}, {x: new Date(2025, 4), y: 6480}, {x: new Date(2025, 5), y: 6480}, {x: new Date(2025, 6), y: 6480}, {x: new Date(2025, 7), y: 6480}, {x: new Date(2025, 8), y: 6480}, {x: new Date(2025, 9), y: 6480}, {x: new Date(2025, 10), y: 6480}, {x: new Date(2025, 11), y: 6480}]
                                                     },
                                                     {type: "line",
                                                      /*
                                                      name: "2022",*/
                                                      name: "2025",
                                                      markerBorderColor: "white",
                                                      markerBorderThickness: 3,
                                                      showInLegend: true,
                                                      yValueFormatString: "#,##0.##",
                                                      color: "blue",
                                                      lineThickness: 5,
                                                      /*
                                                      dataPoints: [{x: new Date(2022, 0), y: 500.00},
                                                                   {x: new Date(2022, 1), y: 500.00},
                                                                   {x: new Date(2022, 2), y: 500.00},
                                                                   {x: new Date(2022, 3), y: 500.00},
                                                                   {x: new Date(2022, 4), y: 500.00},
                                                                   {x: new Date(2022, 5), y: 500.00},
                                                                   {x: new Date(2022, 6), y: 500.00},
                                                                   {x: new Date(2022, 7), y: 500.00},
                                                                   {x: new Date(2022, 8), y: 500.00},
                                                                   {x: new Date(2022, 9), y: 500.00},
                                                                   {x: new Date(2022, 10), y: 500.00},
                                                                   {x: new Date(2022, 11), y: 500.00},]*/
                                                      dataPoints: [{x: new Date(2025, 0), y: 3238.71}, {x: new Date(2025, 1), y: 3415.89}, {x: new Date(2025, 2), y: 3293.28}, {x: new Date(2025, 3), y: 2730.26}, {x: new Date(2025, 4), y: 4004}, {x: new Date(2025, 5), y: 3533.43}, {x: new Date(2025, 6), y: 1454.92}]
                                                      }]
                                            });
function toggleDataSeries(e)
{
    if (typeof (e.dataSeries.visible) === "undefined" || e.dataSeries.visible) {e.dataSeries.visible = false;}
    else {e.dataSeries.visible = true;}
    e.chart.render();
}

totalColumnChart.render();
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwDashboardSalesTonnage = Vue.component("vwDashboardSalesTonnage", function (resolve, reject) {
  jQuery.get("app/views/html/vwDashboardSalesTonnage.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwDashboardSalesTonnage",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardSalesTonnage"].headerBackButton;
                self.event = event;

//app.showView('vwDashboard');
app.replaceView('vwDashboard');

//window.location = '/'            //GO TO HOME

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardSalesTonnage"].headerHomeButton;
                self.event = event;

app.showSidebar();
//app.showView('mainView');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardSalesTonnage"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardSalesTonnage"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          html1: {
            name: "html1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardSalesTonnage"].html1;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardSalesTonnage"].html1;
              self.event = event;

            },

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardSalesTonnage"].html1;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "html1" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUpdate: {
            name: "lblUpdate",
            classes: "",
            input: "",
            title: "",
            text: "2025-07-10 16:30:42",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
//Disable back button
app.DisableBackButton();


//Remove History Browser
app.RemoveHistoryBrowser();


app.sidebar.items[0].disabled = true;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.light;
app.sidebar.items[1].disabled = false;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.info;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


var salesPieChart = new CanvasJS.Chart("sales-pie-chart",
                                       {theme: "light2",
                                         animationEnabled: true,
                                         legend: {fontSize: 9, horizontalAlign: "right", verticalAlign: "center", itemMaxWidth: 150},
                                         title: {text: "1,454.92 Ton"},
                                         axisY: {prefix: ""},
                                         toolTip:{borderThickness: 0, content: "<span style='\"'color: {color};'\"'>{name}</span>: #percent% ({y}Ton)", cornerRadius: 0},
                                         data: [
                                                {type: "pie",
                                                 startAngle: -90,
                                                 showInLegend: "true",
                                                 indexLabelFontSize: 12,
                                                 label: "{name}",
                                                 indexLabel: "{name}",
                                                 /*
                                                 dataPoints: [{y: 100.00, name:"A", legendText:"({name}) A - #percent% ({y} Ton)", exploded: true},
                                                              {y: 100.00, name:"B", legendText:"({name}) B - #percent% ({y} Ton)"},
                                                              {y: 100.00, name:"C", legendText:"({name}) C - #percent% ({y} Ton)"},
                                                              {y: 100.00, name:"D", legendText:"({name}) D - #percent% ({y} Ton)"},
                                                              {y: 100.00, name:"E", legendText:"({name}) E - #percent% ({y} Ton)"}]*/
                                                 dataPoints: [{y: 50.89, name:"AGS", legendText:"({name}) Agus Subagyo - #percent% ({y} Ton)", exploded: true}, {y: 21.32, name:"BINRA", legendText:"({name}) Bintara R - #percent% ({y} Ton)"}, {y: 2.93, name:"BINTA", legendText:"({name}) Bintara A - #percent% ({y} Ton)"}, {y: 145.55, name:"BINTR", legendText:"({name}) Bintoro - #percent% ({y} Ton)"}, {y: 26.5, name:"EDI", legendText:"({name}) Edi Sujarwo - #percent% ({y} Ton)"}, {y: 27.25, name:"HERU", legendText:"({name}) Heru Krisbiantoro - #percent% ({y} Ton)"}, {y: 261.46, name:"IFN", legendText:"({name}) Ifan Prayogo - #percent% ({y} Ton)"}, {y: 33.71, name:"JON", legendText:"({name}) Joni Sulistyono - #percent% ({y} Ton)"}, {y: 106.38, name:"MIRZA", legendText:"({name}) Rachmad Mirza - #percent% ({y} Ton)"}, {y: 70.65, name:"NAC", legendText:"({name}) N. Andi Chandra - #percent% ({y} Ton)"}, {y: 535.24, name:"SAM", legendText:"({name}) Samuel Basuki - #percent% ({y} Ton)"}, {y: 0.26, name:"SPS", legendText:"({name}) Supracor Sejahtera - #percent% ({y} Ton)"}, {y: 102.06, name:"WWN", legendText:"({name}) Wawan - #percent% ({y} Ton)"}, {y: 5.35, name:"YEN", legendText:"({name}) Yeni - #percent% ({y} Ton)"}, {y: 65.35, name:"YOSUA", legendText:"({name}) Yosua Anggara - #percent% ({y} Ton)"}]
                                                }]
                                         });

  salesPieChart.render();
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwDashboardDailyTonnage = Vue.component("vwDashboardDailyTonnage", function (resolve, reject) {
  jQuery.get("app/views/html/vwDashboardDailyTonnage.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwDashboardDailyTonnage",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardDailyTonnage"].headerBackButton;
                self.event = event;

//app.showView('vwDashboard');
app.replaceView('vwDashboard');

//window.location = '/'            //GO TO HOME

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardDailyTonnage"].headerHomeButton;
                self.event = event;

app.showSidebar();
//app.showView('mainView');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardDailyTonnage"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardDailyTonnage"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          html1: {
            name: "html1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardDailyTonnage"].html1;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardDailyTonnage"].html1;
              self.event = event;

            },

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwDashboardDailyTonnage"].html1;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "html1" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUpdate: {
            name: "lblUpdate",
            classes: "",
            input: "",
            title: "",
            text: "2025-07-10 16:30:42",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
//Disable back button
app.DisableBackButton();


//Remove History Browser
app.RemoveHistoryBrowser();


app.sidebar.items[0].disabled = true;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.light;
app.sidebar.items[1].disabled = false;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.info;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


var dailyColumnChart = new CanvasJS.Chart("daily-tonnage",
                                          {animationEnabled: true,
                                            backgroundColor: "transparent",
                                            theme: "theme2",
                                            title: {text: "107.27 Ton"},
                                            axisX: {labelFontSize: 14, valueFormatString: "DD", interval: 1, intervalType: "day"},
                                            axisY: {labelFontSize: 14,interval: 50,prefix: "",minimum: 0,maximum: 250},
                                            toolTip: {borderThickness: 0,cornerRadius: 0,shared: true},
                                            legend: {cursor: "pointer",itemclick: toggleDataSeries},
                                            data: [
                                                   {type: "column",
                                                    name: "Last 31 days",
                                                    showInLegend: true,
                                                    xValueFormatString: "YYYY-MM-DD",
                                                    yValueFormatString: "#,##0.##",
                                                    /*
                                                    dataPoints: [{x: new Date(2022, 1, 1), y: 0},
                                                                 {x: new Date(2022, 1, 2), y: 0},
                                                                 {x: new Date(2022, 1, 3), y: 100.00},
                                                                 {x: new Date(2022, 1, 4), y: 100.00},
                                                                 {x: new Date(2022, 1, 5), y: 100.00},
                                                                 {x: new Date(2022, 1, 6), y: 100.00},
                                                                 {x: new Date(2022, 1, 7), y: 100.00},
                                                                 {x: new Date(2022, 1, 8), y: 100.00},
                                                                 {x: new Date(2022, 1, 9), y: 0},
                                                                 {x: new Date(2022, 1, 10), y: 100.00},
                                                                 {x: new Date(2022, 1, 11), y: 100.00},
                                                                 {x: new Date(2022, 1, 12), y: 100.00},
                                                                 {x: new Date(2022, 1, 13), y: 100.00},
                                                                 {x: new Date(2022, 1, 14), y: 100.00},
                                                                 {x: new Date(2022, 1, 15), y: 100.00},
                                                                 {x: new Date(2022, 1, 16), y: 0},
                                                                 {x: new Date(2022, 1, 17), y: 100.00},
                                                                 {x: new Date(2022, 1, 18), y: 100.00},
                                                                 {x: new Date(2022, 1, 19), y: 100.00},
                                                                 {x: new Date(2022, 1, 20), y: 100.00},
                                                                 {x: new Date(2022, 1, 21), y: 100.00},
                                                                 {x: new Date(2022, 1, 22), y: 100.00},
                                                                 {x: new Date(2022, 1, 23), y: 0},
                                                                 {x: new Date(2022, 1, 24), y: 100.00},
                                                                 {x: new Date(2022, 1, 25), y: 100.00},
                                                                 {x: new Date(2022, 1, 26), y: 100.00},
                                                                 {x: new Date(2022, 1, 27), y: 100.00},
                                                                 {x: new Date(2022, 1, 28), y: 100.00},
                                                                 {x: new Date(2022, 1, 29), y: 100.00},
                                                                 {x: new Date(2022, 1, 30), y: 0},
                                                                 {x: new Date(2022, 1, 31), y: 100.00}]*/
                                                    dataPoints: [{x: new Date(2025, 5, 10), y: 152.32}, {x: new Date(2025, 5, 11), y: 152.4}, {x: new Date(2025, 5, 12), y: 135.64}, {x: new Date(2025, 5, 13), y: 150.64}, {x: new Date(2025, 5, 14), y: 87.65}, {x: new Date(2025, 5, 15), y: 48.11}, {x: new Date(2025, 5, 16), y: 150.76}, {x: new Date(2025, 5, 17), y: 127}, {x: new Date(2025, 5, 18), y: 169.68}, {x: new Date(2025, 5, 19), y: 139.27}, {x: new Date(2025, 5, 20), y: 129.29}, {x: new Date(2025, 5, 21), y: 108}, {x: new Date(2025, 5, 22), y: 0}, {x: new Date(2025, 5, 23), y: 177.46}, {x: new Date(2025, 5, 24), y: 168.17}, {x: new Date(2025, 5, 25), y: 140.19}, {x: new Date(2025, 5, 26), y: 175.89}, {x: new Date(2025, 5, 27), y: 79.14}, {x: new Date(2025, 5, 28), y: 111.07}, {x: new Date(2025, 5, 29), y: 73.09}, {x: new Date(2025, 5, 30), y: 169.64}, {x: new Date(2025, 6, 1), y: 181.63}, {x: new Date(2025, 6, 2), y: 150.93}, {x: new Date(2025, 6, 3), y: 185.03}, {x: new Date(2025, 6, 4), y: 165.33}, {x: new Date(2025, 6, 5), y: 116.19}, {x: new Date(2025, 6, 6), y: 74.68}, {x: new Date(2025, 6, 7), y: 153.89}, {x: new Date(2025, 6, 8), y: 153.73}, {x: new Date(2025, 6, 9), y: 166.24}, {x: new Date(2025, 6, 10), y: 107.27}]
                                                   }]
                                          });
function toggleDataSeries(e)
{
      if (typeof (e.dataSeries.visible) === "undefined" || e.dataSeries.visible){e.dataSeries.visible = false;}
      else {e.dataSeries.visible = true;}
      e.chart.render();
}

dailyColumnChart.render();
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwCalculator = Vue.component("vwCalculator", function (resolve, reject) {
  jQuery.get("app/views/html/vwCalculator.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwCalculator",
          classes: "",
          transitionName: "",
          transitionMode: "in-out",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          headerContainer: {
            name: "headerContainer",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].headerBackButton;
                self.event = event;


//app.showView('vwMain');
app.replaceView('vwMain');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: true,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].headerHomeButton;
                self.event = event;


app.showSidebar();
//app.showView('mainView');


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblDashboard: {
            name: "lblDashboard",
            classes: "",
            input: "",
            title: "",
            text: "Box",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblSheet: {
            name: "lblSheet",
            classes: "",
            input: "",
            title: "",
            text: "Sheet",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblDieCut: {
            name: "lblDieCut",
            classes: "",
            input: "",
            title: "",
            text: "Die Cut",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblLayer: {
            name: "lblLayer",
            classes: "",
            input: "",
            title: "",
            text: "Layer",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          imgCalculatorBox: {
            name: "imgCalculatorBox",
            image: "app/images/mnuCalculatorBox.png",
            classes: "",
            title: "",
            tabIndex: 3,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].imgCalculatorBox;
                self.event = event;

//app.showAlert('You press the image push control with name: ' + self.name);


app.setVar('varNextViewName', 'vwCalculatorBox');


//app.showView('vwCalculatorBox');
app.replaceView('vwCalculatorBox');


//KADANG BISA / KADANG TIDAK
//views.vwCalculatorBox.inAnimation = app.inAnimation.fadeIn;
//views.vwCalculatorBox.outAnimation = app.inAnimation.fadeOut;

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          imgCalculatorSheet: {
            name: "imgCalculatorSheet",
            image: "app/images/mnuCalculatorSheet.png",
            classes: "",
            title: "",
            tabIndex: 4,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].imgCalculatorSheet;
                self.event = event;

//app.showAlert('You press the image push control with name: ' + self.name);


app.setVar('varNextViewName', 'vwCalculatorSheet');


//app.showView('vwCalculatorSheet');
app.replaceView('vwCalculatorSheet');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          imgCalculatorLayer: {
            name: "imgCalculatorLayer",
            image: "app/images/mnuCalculatorLayer.png",
            classes: "",
            title: "",
            tabIndex: 6,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].imgCalculatorLayer;
                self.event = event;

//app.showAlert('You press the image push control with name: ' + self.name);


app.setVar('varNextViewName', 'vwCalculatorLayer');


//app.showView('vwCalculatorLayer');
app.replaceView('vwCalculatorLayer');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          imgCalculatorDC: {
            name: "imgCalculatorDC",
            image: "app/images/mnuCalculatorDc.png",
            classes: "",
            title: "",
            tabIndex: 5,
            kind: "light",
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculator"].imgCalculatorDC;
                self.event = event;

//app.showAlert('You press the image push control with name: ' + self.name);


app.setVar('varNextViewName', 'vwCalculatorDC');


//app.showView('vwCalculatorDC');
app.replaceView('vwCalculatorDC');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblVersion: {
            name: "lblVersion",
            classes: "",
            input: "",
            title: "",
            text: "Version",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
//Disable back button
app.DisableBackButton();


//Remove History Browser
app.RemoveHistoryBrowser();


app.setVar('varBersihkanInputan', 1);


views.vwCalculator.lblVersion.text = 'v' + app.version
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
app.setVar('varBersihkanInputan', 1);

//BISA TAPI SETELAH 3X SHOW/BACK
/*if(app.store.varNextViewName == views.vwCalculatorBox.name){
    views.vwCalculatorBox.inAnimation = app.inAnimation.fadeIn;
    views.vwCalculatorBox.outAnimation = app.inAnimation.fadeOut;
}*/
      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwCalculatorBox = Vue.component("vwCalculatorBox", function (resolve, reject) {
  jQuery.get("app/views/html/vwCalculatorBox.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwCalculatorBox",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].headerBackButton;
                self.event = event;

//app.showView('vwCalculator');
app.replaceView('vwCalculator');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].headerHomeButton;
                self.event = event;

app.showSidebar();
////app.showView('mainView');


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selTipe: {
            name: "selTipe",
            value: null,
            items: ["-", "A0", "A1", "A2", "A3"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selTipe;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

// Place here the Javascript code to be executed in the "Change" event of the "selTipe" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List


            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblTipe: {
            name: "lblTipe",
            classes: "",
            input: "",
            title: "",
            text: "Tipe",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPanjang: {
            name: "lblPanjang",
            classes: "",
            input: "",
            title: "",
            text: "Panjang",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblLebar: {
            name: "lblLebar",
            classes: "",
            input: "",
            title: "",
            text: "Lebar",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblTinggi: {
            name: "lblTinggi",
            classes: "",
            input: "",
            title: "",
            text: "Tinggi",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selFlute: {
            name: "selFlute",
            value: null,
            items: ["-", "A", "B", "C", "E", "AB", "BC", "EC"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 4,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selFlute;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);
if(self.value === '-')
{
 views.vwCalculatorBox.selKw1.disabled = true;
 views.vwCalculatorBox.selKw2.disabled = true
 views.vwCalculatorBox.selKw3.disabled = true;
 views.vwCalculatorBox.selKw4.disabled = true;
 views.vwCalculatorBox.selKw5.disabled = true;
}
else if(self.value === 'A' || self.value === 'C')
{
 views.vwCalculatorBox.selKw1.disabled = false;
 views.vwCalculatorBox.selKw2.itemIndex = 0;
 views.vwCalculatorBox.selKw2.disabled = true
 views.vwCalculatorBox.selKw3.itemIndex = 0;
 views.vwCalculatorBox.selKw3.disabled = true;
 views.vwCalculatorBox.selKw4.disabled = false;
 views.vwCalculatorBox.selKw5.disabled = false;
}
else if(self.value === 'B' || self.value === 'E')
{
 views.vwCalculatorBox.selKw1.disabled = false;
 views.vwCalculatorBox.selKw2.disabled = false;
 views.vwCalculatorBox.selKw3.itemIndex = 0;
 views.vwCalculatorBox.selKw3.disabled = true;
 views.vwCalculatorBox.selKw4.itemIndex = 0;
 views.vwCalculatorBox.selKw4.disabled = true;
 views.vwCalculatorBox.selKw5.disabled = false;
}
else if(self.value === 'AB' || self.value === 'BC')
{
 views.vwCalculatorBox.selKw1.disabled = false;
 views.vwCalculatorBox.selKw2.disabled = false;
 views.vwCalculatorBox.selKw3.disabled = false;
 views.vwCalculatorBox.selKw4.disabled = false;
 views.vwCalculatorBox.selKw5.disabled = false;
}
            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblFlute: {
            name: "lblFlute",
            classes: "",
            input: "",
            title: "",
            text: "Flute",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inOngkosKerja: {
            name: "inOngkosKerja",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 13,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inQty: {
            name: "inQty",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 14,
            readonly: false,
            min: 0,
            max: 9999999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inToleransi: {
            name: "inToleransi",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 15,
            readonly: false,
            min: 0,
            max: 100,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inHargaBox: {
            name: "inHargaBox",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 18,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnHitung: {
            name: "btnHitung",
            classes: "",
            size: "md",
            title: "",
            tabIndex: 19,
            text: "Hitung",
            kind: "primary",
            outline: false,
            active: false,
            leftIcon: "fas fa-calculator",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].btnHitung;
                self.event = event;

var varTipe = views.vwCalculatorBox.selTipe.value;


if (varTipe === null || varTipe === '-')
{
   app.focusControl('selTipe');
   app.showAlert('Pilih tipe box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selTipe');
   return;
}


if (views.vwCalculatorBox.selFlute.value === null || views.vwCalculatorBox.selFlute.value === '-')
{
   app.focusControl('selFlute');
   app.showAlert('Pilih jenis fluting terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selFlute');
   return;
}


if (views.vwCalculatorBox.inPanjang.value === '' || views.vwCalculatorBox.inPanjang.value === 0){
   app.focusControl('inPanjang');
   app.showAlert('Masukkan panjang box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inPanjang');
   return;}
else{
   views.vwCalculatorBox.inPanjang.value = Number(views.vwCalculatorBox.inPanjang.value);}


if (views.vwCalculatorBox.inLebar.value === '' || views.vwCalculatorBox.inLebar.value === 0){
   app.focusControl('inLebar');
   app.showAlert('Masukkan lebar box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inLebar');
   return;}
else{
   views.vwCalculatorBox.inLebar.value = Number(views.vwCalculatorBox.inLebar.value);}


if (views.vwCalculatorBox.inTinggi.value === '' || views.vwCalculatorBox.inTinggi.value === 0){
   app.focusControl('inTinggi');
   app.showAlert('Masukkan tinggi box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inTinggi');
   return;}
else{
   views.vwCalculatorBox.inTinggi.value = Number(views.vwCalculatorBox.inTinggi.value);}


if (views.vwCalculatorBox.selKw1.disabled === false && (views.vwCalculatorBox.selKw1.value === null || views.vwCalculatorBox.selKw1.value === '-'))
{
   app.focusControl('selKw1');
   app.showAlert('Pilih kwalitas/substance/lapisan 1 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw1');
   return;
}


if (views.vwCalculatorBox.selKw2.disabled === false && (views.vwCalculatorBox.selKw2.value === null || views.vwCalculatorBox.selKw2.value === '-'))
{
   app.focusControl('selKw2');
   app.showAlert('Pilih kwalitas/substance/lapisan 2 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw2');
   return;
}


if (views.vwCalculatorBox.selKw3.disabled === false && (views.vwCalculatorBox.selKw3.value === null || views.vwCalculatorBox.selKw3.value === '-'))
{
   app.focusControl('selKw3');
   app.showAlert('Pilih kwalitas/substance/lapisan 3 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw3');
   return;
}


if (views.vwCalculatorBox.selKw4.disabled === false && (views.vwCalculatorBox.selKw4.value === null || views.vwCalculatorBox.selKw4.value === '-'))
{
   app.focusControl('selKw4');
   app.showAlert('Pilih kwalitas/substance/lapisan 4 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw4');
   return;
}


if (views.vwCalculatorBox.selKw5.disabled === false && (views.vwCalculatorBox.selKw5.value === null || views.vwCalculatorBox.selKw5.value === '-'))
{
   app.focusControl('selKw5');
   app.showAlert('Pilih kwalitas/substance/lapisan 5 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw5');
   return;
}


if (views.vwCalculatorBox.inOngkosKerja.value === '' || views.vwCalculatorBox.inOngkosKerja.value === null){
   views.vwCalculatorBox.inOngkosKerja.value = 0;}
else{
   views.vwCalculatorBox.inOngkosKerja.value = Number(views.vwCalculatorBox.inOngkosKerja.value);}


if (views.vwCalculatorBox.inQty.value === '' || views.vwCalculatorBox.inQty.value === null){
   views.vwCalculatorBox.inQty.value = 0;}
else{
   views.vwCalculatorBox.inQty.value = Number(views.vwCalculatorBox.inQty.value);}


if (views.vwCalculatorBox.inToleransi.value === '' || views.vwCalculatorBox.inToleransi.value === null){
   views.vwCalculatorBox.inToleransi.value = 0;}
else if (views.vwCalculatorBox.inToleransi.value > 100){
   views.vwCalculatorBox.inToleransi.value = 100;}
else{
   views.vwCalculatorBox.inToleransi.value = Number(views.vwCalculatorBox.inToleransi.value);}


if (views.vwCalculatorBox.selWax.value === null || views.vwCalculatorBox.selWax.value === '-')
{
   app.focusControl('selWax');
   app.showAlert('Pilih wax terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selWax');
   return;
}


if (views.vwCalculatorBox.inHargaBox.value === '' || views.vwCalculatorBox.inHargaBox.value === null){
   views.vwCalculatorBox.inHargaBox.value = 0;}
else{
   views.vwCalculatorBox.inHargaBox.value = Number(views.vwCalculatorBox.inHargaBox.value);}


if(varTipe === 'A0'){app.HitungBoxA0();}
else if(varTipe === 'A1'){app.HitungBoxA1();}
else if(varTipe === 'A2'){app.HitungBoxA2();}
else if(varTipe === 'A3'){app.HitungBoxA3();}

//app.setVar('LastViewName', views.vwCalculatorBox.name);
//app.setVar('BersihkanInputan', 0);
app.replaceView('vwResultBox');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw1: {
            name: "lblKw1",
            classes: "",
            input: "",
            title: "",
            text: "Kw1",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inTinggi: {
            name: "inTinggi",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 7,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw2: {
            name: "lblKw2",
            classes: "",
            input: "",
            title: "",
            text: "Kw2",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw3: {
            name: "lblKw3",
            classes: "",
            input: "",
            title: "",
            text: "Kw3",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw4: {
            name: "lblKw4",
            classes: "",
            input: "",
            title: "",
            text: "Kw4",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw5: {
            name: "lblKw5",
            classes: "",
            input: "",
            title: "",
            text: "Kw5",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblOngkosKerja: {
            name: "lblOngkosKerja",
            classes: "",
            input: "",
            title: "",
            text: "Ongkos",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblQty: {
            name: "lblQty",
            classes: "",
            input: "",
            title: "",
            text: "Qty",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblToleransi: {
            name: "lblToleransi",
            classes: "",
            input: "",
            title: "",
            text: "Toleransi",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPersen: {
            name: "lblPersen",
            classes: "",
            input: "",
            title: "",
            text: "%",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selWax: {
            name: "selWax",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 16,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selWax;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          chkIncludePPN: {
            name: "chkIncludePPN",
            value: false,
            text: "Include PPN",
            classes: "",
            title: "",
            tabIndex: 17,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblWax: {
            name: "lblWax",
            classes: "",
            input: "",
            title: "",
            text: "Wax",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inPanjang: {
            name: "inPanjang",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 5,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inLebar: {
            name: "inLebar",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 6,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblHargaBox: {
            name: "lblHargaBox",
            classes: "",
            input: "",
            title: "",
            text: "Hrg Box",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw1: {
            name: "selKw1",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 8,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selKw1;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw2: {
            name: "selKw2",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 9,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selKw2;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw3: {
            name: "selKw3",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 10,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selKw3;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw4: {
            name: "selKw4",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 11,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selKw4;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw5: {
            name: "selKw5",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 12,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorBox"].selKw5;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.hideSidebar();


app.DisableBackButton();          //Disable back button


app.sidebar.items[0].disabled = false;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.info;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


app.RemoveHistoryBrowser();     //Remove History Browser


if(app.store.varBersihkanInputan == 1)
{
    app.BersihkanInputan();

    /*
    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125',
                          'K135', 'K150', 'K200', 'K275', 'K300', 'K440', 'M090', 'M110', 'M112',
                          'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W200'];*/

    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125', 'K135', 'K150', 'K186', 'K200', 'K275', 'K300', 'K400', 'K440', 'M090', 'M100', 'M110', 'M112', 'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W170', 'W200', 'W250'];

    views.vwCalculatorBox.selKw1.items = varKodeKertas;
    views.vwCalculatorBox.selKw2.items = varKodeKertas;
    views.vwCalculatorBox.selKw3.items = varKodeKertas;
    views.vwCalculatorBox.selKw4.items = varKodeKertas;
    views.vwCalculatorBox.selKw5.items = varKodeKertas;


    /*
    const varKodeWax = ['-', 'NON', 'IN', 'OUT', 'IN-OUT'];*/

    const varKodeWax = ['-', 'IN', 'IN-OUT', 'NON', 'OUT'];

    views.vwCalculatorBox.selWax.items = varKodeWax;
}


app.setVar('varBersihkanInputan', 0);


//app.setVar('LastViewName', views.vwCalculatorBox.name);
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
//app.setVar("LastViewName", views.vwCalculatorBox.name);
      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwCalculatorSheet = Vue.component("vwCalculatorSheet", function (resolve, reject) {
  jQuery.get("app/views/html/vwCalculatorSheet.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwCalculatorSheet",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].headerBackButton;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "headerBackButton" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List

//app.showView('vwCalculator');
app.replaceView('vwCalculator');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].headerHomeButton;
                self.event = event;


app.showSidebar();
////app.showView('mainView');


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selTipe: {
            name: "selTipe",
            value: null,
            items: ["-", "SH", "SHCR"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selTipe;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

// Place here the Javascript code to be executed in the "Change" event of the "selTipe" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List


            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblTipe: {
            name: "lblTipe",
            classes: "",
            input: "",
            title: "",
            text: "Tipe",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPanjang: {
            name: "lblPanjang",
            classes: "",
            input: "",
            title: "",
            text: "Panjang",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblLebar: {
            name: "lblLebar",
            classes: "",
            input: "",
            title: "",
            text: "Lebar",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selFlute: {
            name: "selFlute",
            value: null,
            items: ["-", "A", "B", "C", "E", "AB", "BC", "EC"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 4,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selFlute;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);
if(self.value === '-')
{
 views.vwCalculatorSheet.selKw1.disabled = true;
 views.vwCalculatorSheet.selKw2.disabled = true
 views.vwCalculatorSheet.selKw3.disabled = true;
 views.vwCalculatorSheet.selKw4.disabled = true;
 views.vwCalculatorSheet.selKw5.disabled = true;
}
else if(self.value === 'A' || self.value === 'C')
{
 views.vwCalculatorSheet.selKw1.disabled = false;
 views.vwCalculatorSheet.selKw2.itemIndex = 0;
 views.vwCalculatorSheet.selKw2.disabled = true
 views.vwCalculatorSheet.selKw3.itemIndex = 0;
 views.vwCalculatorSheet.selKw3.disabled = true;
 views.vwCalculatorSheet.selKw4.disabled = false;
 views.vwCalculatorSheet.selKw5.disabled = false;
}
else if(self.value === 'B' || self.value === 'E')
{
 views.vwCalculatorSheet.selKw1.disabled = false;
 views.vwCalculatorSheet.selKw2.disabled = false;
 views.vwCalculatorSheet.selKw3.itemIndex = 0;
 views.vwCalculatorSheet.selKw3.disabled = true;
 views.vwCalculatorSheet.selKw4.itemIndex = 0;
 views.vwCalculatorSheet.selKw4.disabled = true;
 views.vwCalculatorSheet.selKw5.disabled = false;
}
else if(self.value === 'AB' || self.value === 'BC')
{
 views.vwCalculatorSheet.selKw1.disabled = false;
 views.vwCalculatorSheet.selKw2.disabled = false;
 views.vwCalculatorSheet.selKw3.disabled = false;
 views.vwCalculatorSheet.selKw4.disabled = false;
 views.vwCalculatorSheet.selKw5.disabled = false;
}
            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblFlute: {
            name: "lblFlute",
            classes: "",
            input: "",
            title: "",
            text: "Flute",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inHargaIndex: {
            name: "inHargaIndex",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 12,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inQty: {
            name: "inQty",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 13,
            readonly: false,
            min: 0,
            max: 9999999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inToleransi: {
            name: "inToleransi",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 14,
            readonly: false,
            min: 0,
            max: 100,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inHargaSheet: {
            name: "inHargaSheet",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 18,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnHitung: {
            name: "btnHitung",
            classes: "",
            size: "md",
            title: "",
            tabIndex: 19,
            text: "Hitung",
            kind: "primary",
            outline: false,
            active: false,
            leftIcon: "fas fa-calculator",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].btnHitung;
                self.event = event;

var varTipe = views.vwCalculatorSheet.selTipe.value;


if (varTipe === null || varTipe === '-')
{
   app.focusControl('selTipe');
   app.showAlert('Pilih tipe sheet terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selTipe');
   return;
}


if (views.vwCalculatorSheet.selFlute.value === null || views.vwCalculatorSheet.selFlute.value === '-')
{
   app.focusControl('selFlute');
   app.showAlert('Pilih jenis fluting terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selFlute');
   return;
}


if (views.vwCalculatorSheet.inPanjang.value === '' || views.vwCalculatorSheet.inPanjang.value === 0){
   app.focusControl('inPanjang');
   app.showAlert('Masukkan panjang sheet terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inPanjang');
   return;}
else{
   views.vwCalculatorSheet.inPanjang.value = Number(views.vwCalculatorSheet.inPanjang.value);}


if (views.vwCalculatorSheet.inLebar.value === '' || views.vwCalculatorSheet.inLebar.value === 0){
   app.focusControl('inLebar');
   app.showAlert('Masukkan lebar sheet terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inLebar');
   return;}
else{
   views.vwCalculatorSheet.inLebar.value = Number(views.vwCalculatorSheet.inLebar.value);}


if (views.vwCalculatorSheet.selKw1.disabled === false && (views.vwCalculatorSheet.selKw1.value === null || views.vwCalculatorSheet.selKw1.value === '-'))
{
   app.focusControl('selKw1');
   app.showAlert('Pilih kwalitas/substance/lapisan 1 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw1');
   return;
}


if (views.vwCalculatorSheet.selKw2.disabled === false && (views.vwCalculatorSheet.selKw2.value === null || views.vwCalculatorSheet.selKw2.value === '-'))
{
   app.focusControl('selKw2');
   app.showAlert('Pilih kwalitas/substance/lapisan 2 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw2');
   return;
}


if (views.vwCalculatorSheet.selKw3.disabled === false && (views.vwCalculatorSheet.selKw3.value === null || views.vwCalculatorSheet.selKw3.value === '-'))
{
   app.focusControl('selKw3');
   app.showAlert('Pilih kwalitas/substance/lapisan 3 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw3');
   return;
}


if (views.vwCalculatorSheet.selKw4.disabled === false && (views.vwCalculatorSheet.selKw4.value === null || views.vwCalculatorSheet.selKw4.value === '-'))
{
   app.focusControl('selKw4');
   app.showAlert('Pilih kwalitas/substance/lapisan 4 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw4');
   return;
}


if (views.vwCalculatorSheet.selKw5.disabled === false && (views.vwCalculatorSheet.selKw5.value === null || views.vwCalculatorSheet.selKw5.value === '-'))
{
   app.focusControl('selKw5');
   app.showAlert('Pilih kwalitas/substance/lapisan 5 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw5');
   return;
}


if (views.vwCalculatorSheet.inHargaIndex.value === '' || views.vwCalculatorSheet.inHargaIndex.value === null){
   views.vwCalculatorSheet.inHargaIndex.value = 0;}
else{
   views.vwCalculatorSheet.inHargaIndex.value = Number(views.vwCalculatorSheet.inHargaIndex.value);}


if (views.vwCalculatorSheet.inQty.value === '' || views.vwCalculatorSheet.inQty.value === null){
   views.vwCalculatorSheet.inQty.value = 0;}
else{
   views.vwCalculatorSheet.inQty.value = Number(views.vwCalculatorSheet.inQty.value);}


if (views.vwCalculatorSheet.inToleransi.value === '' || views.vwCalculatorSheet.inToleransi.value === null){
   views.vwCalculatorSheet.inToleransi.value = 0;}
else if (views.vwCalculatorSheet.inToleransi.value > 100){
   views.vwCalculatorSheet.inToleransi.value = 100;}
else{
   views.vwCalculatorSheet.inToleransi.value = Number(views.vwCalculatorSheet.inToleransi.value);}


if (views.vwCalculatorSheet.selWax.value === null || views.vwCalculatorSheet.selWax.value === '-')
{
   app.focusControl('selWax');
   app.showAlert('Pilih wax terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selWax');
   return;
}


if (views.vwCalculatorSheet.inHargaSheet.value === '' || views.vwCalculatorSheet.inHargaSheet.value === null){
   views.vwCalculatorSheet.inHargaSheet.value = 0;}
else{
   views.vwCalculatorSheet.inHargaSheet.value = Number(views.vwCalculatorSheet.inHargaSheet.value);}


app.HitungSheet();


//app.setVar('LastViewName', views.vwCalculatorSheet.name);
//app.setVar('BersihkanInputan', 0);
//app.showView('vwResultSheet');
app.replaceView('vwResultSheet');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw1: {
            name: "lblKw1",
            classes: "",
            input: "",
            title: "",
            text: "Kw1",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw2: {
            name: "lblKw2",
            classes: "",
            input: "",
            title: "",
            text: "Kw2",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw3: {
            name: "lblKw3",
            classes: "",
            input: "",
            title: "",
            text: "Kw3",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw4: {
            name: "lblKw4",
            classes: "",
            input: "",
            title: "",
            text: "Kw4",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw5: {
            name: "lblKw5",
            classes: "",
            input: "",
            title: "",
            text: "Kw5",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblHargaIndex: {
            name: "lblHargaIndex",
            classes: "",
            input: "",
            title: "",
            text: "Harga Index",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblQty: {
            name: "lblQty",
            classes: "",
            input: "",
            title: "",
            text: "Qty",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblToleransi: {
            name: "lblToleransi",
            classes: "",
            input: "",
            title: "",
            text: "Toleransi",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPersen: {
            name: "lblPersen",
            classes: "",
            input: "",
            title: "",
            text: "%",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selWax: {
            name: "selWax",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 16,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selWax;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          chkIncludePPN: {
            name: "chkIncludePPN",
            value: false,
            text: "Include PPN",
            classes: "",
            title: "",
            tabIndex: 17,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblWax: {
            name: "lblWax",
            classes: "",
            input: "",
            title: "",
            text: "Wax",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inPanjang: {
            name: "inPanjang",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 5,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inLebar: {
            name: "inLebar",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 6,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblHargaSheet: {
            name: "lblHargaSheet",
            classes: "",
            input: "",
            title: "",
            text: "Hrg Sheet",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw1: {
            name: "selKw1",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 7,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selKw1;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw2: {
            name: "selKw2",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 8,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selKw2;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw3: {
            name: "selKw3",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 9,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selKw3;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw4: {
            name: "selKw4",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 10,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selKw4;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw5: {
            name: "selKw5",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 11,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorSheet"].selKw5;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          label1: {
            name: "label1",
            classes: "",
            input: "",
            title: "",
            text: "%",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPotongan: {
            name: "lblPotongan",
            classes: "",
            input: "",
            title: "",
            text: "Potongan",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inPotongan: {
            name: "inPotongan",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 15,
            readonly: false,
            min: 0,
            max: 100,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.hideSidebar();


app.DisableBackButton();          //Disable back button


app.sidebar.items[0].disabled = false;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.info;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


app.RemoveHistoryBrowser();     //Remove History Browser


if(app.store.varBersihkanInputan == 1)
{
    app.BersihkanInputan();

    /*
    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125',
                          'K135', 'K150', 'K200', 'K275', 'K300', 'K440', 'M090', 'M110', 'M112',
                          'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W200'];*/

    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125', 'K135', 'K150', 'K186', 'K200', 'K275', 'K300', 'K400', 'K440', 'M090', 'M100', 'M110', 'M112', 'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W170', 'W200', 'W250'];

    views.vwCalculatorSheet.selKw1.items = varKodeKertas;
    views.vwCalculatorSheet.selKw2.items = varKodeKertas;
    views.vwCalculatorSheet.selKw3.items = varKodeKertas;
    views.vwCalculatorSheet.selKw4.items = varKodeKertas;
    views.vwCalculatorSheet.selKw5.items = varKodeKertas;


    /*
    const varKodeWax = ['-', 'NON', 'IN', 'OUT', 'IN-OUT'];*/

    const varKodeWax = ['-', 'IN', 'IN-OUT', 'NON', 'OUT'];

    views.vwCalculatorSheet.selWax.items = varKodeWax;
}


app.setVar('varBersihkanInputan', 0);


//app.setVar('LastViewName', views.vwCalculatorSheet.name);
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
//app.setVar("LastViewName", views.vwCalculatorSheet.name);
      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwCalculatorDC = Vue.component("vwCalculatorDC", function (resolve, reject) {
  jQuery.get("app/views/html/vwCalculatorDC.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwCalculatorDC",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].headerBackButton;
                self.event = event;

//app.showView('vwCalculator');
app.replaceView('vwCalculator');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].headerHomeButton;
                self.event = event;

app.showSidebar();
////app.showView('mainView');


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selTipe: {
            name: "selTipe",
            value: null,
            items: ["-", "DC"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selTipe;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

// Place here the Javascript code to be executed in the "Change" event of the "selTipe" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List


            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblTipe: {
            name: "lblTipe",
            classes: "",
            input: "",
            title: "",
            text: "Tipe",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPanjang: {
            name: "lblPanjang",
            classes: "",
            input: "",
            title: "",
            text: "Panjang",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblLebar: {
            name: "lblLebar",
            classes: "",
            input: "",
            title: "",
            text: "Lebar",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selFlute: {
            name: "selFlute",
            value: null,
            items: ["-", "A", "B", "C", "E", "AB", "BC", "EC"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 4,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selFlute;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);
if(self.value === '-')
{
 views.vwCalculatorDC.selKw1.disabled = true;
 views.vwCalculatorDC.selKw2.disabled = true
 views.vwCalculatorDC.selKw3.disabled = true;
 views.vwCalculatorDC.selKw4.disabled = true;
 views.vwCalculatorDC.selKw5.disabled = true;
}
else if(self.value === 'A' || self.value === 'C')
{
 views.vwCalculatorDC.selKw1.disabled = false;
 views.vwCalculatorDC.selKw2.itemIndex = 0;
 views.vwCalculatorDC.selKw2.disabled = true
 views.vwCalculatorDC.selKw3.itemIndex = 0;
 views.vwCalculatorDC.selKw3.disabled = true;
 views.vwCalculatorDC.selKw4.disabled = false;
 views.vwCalculatorDC.selKw5.disabled = false;
}
else if(self.value === 'B' || self.value === 'E')
{
 views.vwCalculatorDC.selKw1.disabled = false;
 views.vwCalculatorDC.selKw2.disabled = false;
 views.vwCalculatorDC.selKw3.itemIndex = 0;
 views.vwCalculatorDC.selKw3.disabled = true;
 views.vwCalculatorDC.selKw4.itemIndex = 0;
 views.vwCalculatorDC.selKw4.disabled = true;
 views.vwCalculatorDC.selKw5.disabled = false;
}
else if(self.value === 'AB' || self.value === 'BC')
{
 views.vwCalculatorDC.selKw1.disabled = false;
 views.vwCalculatorDC.selKw2.disabled = false;
 views.vwCalculatorDC.selKw3.disabled = false;
 views.vwCalculatorDC.selKw4.disabled = false;
 views.vwCalculatorDC.selKw5.disabled = false;
}
            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblFlute: {
            name: "lblFlute",
            classes: "",
            input: "",
            title: "",
            text: "Flute",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inOngkosKerja: {
            name: "inOngkosKerja",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 12,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inQty: {
            name: "inQty",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 13,
            readonly: false,
            min: 0,
            max: 9999999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inToleransi: {
            name: "inToleransi",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 14,
            readonly: false,
            min: 0,
            max: 100,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnHitung: {
            name: "btnHitung",
            classes: "",
            size: "md",
            title: "",
            tabIndex: 19,
            text: "Hitung",
            kind: "primary",
            outline: false,
            active: false,
            leftIcon: "fas fa-calculator",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].btnHitung;
                self.event = event;

//var varTipe = views.vwCalculatorDC.selTipe.value;
var varTipe = 'DC';

/*
if (varTipe === null || varTipe === '-')
{
   app.focusControl('selTipe');
   app.showAlert('Pilih tipe box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selTipe');
   return;
}*/


if (views.vwCalculatorDC.selFlute.value === null || views.vwCalculatorDC.selFlute.value === '-')
{
   app.focusControl('selFlute');
   app.showAlert('Pilih jenis fluting terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selFlute');
   return;
}


if (views.vwCalculatorDC.inPanjang.value === '' || views.vwCalculatorDC.inPanjang.value === 0){
   app.focusControl('inPanjang');
   app.showAlert('Masukkan panjang box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inPanjang');
   return;}
else{
   views.vwCalculatorDC.inPanjang.value = Number(views.vwCalculatorDC.inPanjang.value);}


if (views.vwCalculatorDC.inLebar.value === '' || views.vwCalculatorDC.inLebar.value === 0){
   app.focusControl('inLebar');
   app.showAlert('Masukkan lebar box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inLebar');
   return;}
else{
   views.vwCalculatorDC.inLebar.value = Number(views.vwCalculatorDC.inLebar.value);}

/*
if (views.vwCalculatorDC.inTinggi.value === '' || views.vwCalculatorDC.inTinggi.value === 0){
   app.focusControl('inTinggi');
   app.showAlert('Masukkan tinggi box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inTinggi');
   return;}
else{
   views.vwCalculatorDC.inTinggi.value = Number(views.vwCalculatorDC.inTinggi.value);}
*/

if (views.vwCalculatorDC.selKw1.disabled === false && (views.vwCalculatorDC.selKw1.value === null || views.vwCalculatorDC.selKw1.value === '-'))
{
   app.focusControl('selKw1');
   app.showAlert('Pilih kwalitas/substance/lapisan 1 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw1');
   return;
}


if (views.vwCalculatorDC.selKw2.disabled === false && (views.vwCalculatorDC.selKw2.value === null || views.vwCalculatorDC.selKw2.value === '-'))
{
   app.focusControl('selKw2');
   app.showAlert('Pilih kwalitas/substance/lapisan 2 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw2');
   return;
}


if (views.vwCalculatorDC.selKw3.disabled === false && (views.vwCalculatorDC.selKw3.value === null || views.vwCalculatorDC.selKw3.value === '-'))
{
   app.focusControl('selKw3');
   app.showAlert('Pilih kwalitas/substance/lapisan 3 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw3');
   return;
}


if (views.vwCalculatorDC.selKw4.disabled === false && (views.vwCalculatorDC.selKw4.value === null || views.vwCalculatorDC.selKw4.value === '-'))
{
   app.focusControl('selKw4');
   app.showAlert('Pilih kwalitas/substance/lapisan 4 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw4');
   return;
}


if (views.vwCalculatorDC.selKw5.disabled === false && (views.vwCalculatorDC.selKw5.value === null || views.vwCalculatorDC.selKw5.value === '-'))
{
   app.focusControl('selKw5');
   app.showAlert('Pilih kwalitas/substance/lapisan 5 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw5');
   return;
}


if (views.vwCalculatorDC.inOngkosKerja.value === '' || views.vwCalculatorDC.inOngkosKerja.value === null){
   views.vwCalculatorDC.inOngkosKerja.value = 0;}
else{
   views.vwCalculatorDC.inOngkosKerja.value = Number(views.vwCalculatorDC.inOngkosKerja.value);}


if (views.vwCalculatorDC.inQty.value === '' || views.vwCalculatorDC.inQty.value === null){
   views.vwCalculatorDC.inQty.value = 0;}
else{
   views.vwCalculatorDC.inQty.value = Number(views.vwCalculatorDC.inQty.value);}


if (views.vwCalculatorDC.inToleransi.value === '' || views.vwCalculatorDC.inToleransi.value === null){
   views.vwCalculatorDC.inToleransi.value = 0;}
else if (views.vwCalculatorDC.inToleransi.value > 100){
   views.vwCalculatorDC.inToleransi.value = 100;}
else{
   views.vwCalculatorDC.inToleransi.value = Number(views.vwCalculatorDC.inToleransi.value);}


if (views.vwCalculatorDC.selWax.value === null || views.vwCalculatorDC.selWax.value === '-')
{
   app.focusControl('selWax');
   app.showAlert('Pilih wax terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selWax');
   return;
}


if (views.vwCalculatorDC.inBagiDC.value === '' || views.vwCalculatorDC.inBagiDC.value === null){
   views.vwCalculatorDC.inBagiDC.value = 0;}
else{
   views.vwCalculatorDC.inBagiDC.value = Number(views.vwCalculatorDC.inBagiDC.value);}


if (views.vwCalculatorDC.inHargaBox.value === '' || views.vwCalculatorDC.inHargaBox.value === null){
   views.vwCalculatorDC.inHargaBox.value = 0;}
else{
   views.vwCalculatorDC.inHargaBox.value = Number(views.vwCalculatorDC.inHargaBox.value);}


if(varTipe === 'DC'){app.HitungDC();}

//app.setVar('LastViewName', views.vwCalculatorDC.name);
//app.setVar('BersihkanInputan', 0);
app.replaceView('vwResultDC');


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw1: {
            name: "lblKw1",
            classes: "",
            input: "",
            title: "",
            text: "Kw1",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw2: {
            name: "lblKw2",
            classes: "",
            input: "",
            title: "",
            text: "Kw2",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw3: {
            name: "lblKw3",
            classes: "",
            input: "",
            title: "",
            text: "Kw3",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw4: {
            name: "lblKw4",
            classes: "",
            input: "",
            title: "",
            text: "Kw4",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw5: {
            name: "lblKw5",
            classes: "",
            input: "",
            title: "",
            text: "Kw5",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblOngkosKerja: {
            name: "lblOngkosKerja",
            classes: "",
            input: "",
            title: "",
            text: "Ongkos",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblQty: {
            name: "lblQty",
            classes: "",
            input: "",
            title: "",
            text: "Qty",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblToleransi: {
            name: "lblToleransi",
            classes: "",
            input: "",
            title: "",
            text: "Toleransi",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPersen: {
            name: "lblPersen",
            classes: "",
            input: "",
            title: "",
            text: "%",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inPanjang: {
            name: "inPanjang",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 5,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inLebar: {
            name: "inLebar",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 6,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw1: {
            name: "selKw1",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 7,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selKw1;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw2: {
            name: "selKw2",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 8,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selKw2;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw3: {
            name: "selKw3",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 9,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selKw3;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw4: {
            name: "selKw4",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 10,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selKw4;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw5: {
            name: "selKw5",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 11,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selKw5;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inBagiDC: {
            name: "inBagiDC",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 15,
            readonly: false,
            min: 0,
            max: 100,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblBagiDC: {
            name: "lblBagiDC",
            classes: "",
            input: "",
            title: "",
            text: "Bagi DC",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selWax: {
            name: "selWax",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 16,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorDC"].selWax;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblWax: {
            name: "lblWax",
            classes: "",
            input: "",
            title: "",
            text: "Wax",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          chkIncludePPN: {
            name: "chkIncludePPN",
            value: false,
            text: "Include PPN",
            classes: "",
            title: "",
            tabIndex: 17,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblHargaBox: {
            name: "lblHargaBox",
            classes: "",
            input: "",
            title: "",
            text: "Hrg Box",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inHargaBox: {
            name: "inHargaBox",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 18,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.hideSidebar();


app.DisableBackButton();          //Disable back button


app.sidebar.items[0].disabled = false;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.info;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


app.RemoveHistoryBrowser();     //Remove History Browser


if(app.store.varBersihkanInputan == 1)
{
    app.BersihkanInputan();

    /*
    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125',
                          'K135', 'K150', 'K200', 'K275', 'K300', 'K440', 'M090', 'M110', 'M112',
                          'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W200'];*/

    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125', 'K135', 'K150', 'K186', 'K200', 'K275', 'K300', 'K400', 'K440', 'M090', 'M100', 'M110', 'M112', 'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W170', 'W200', 'W250'];

    views.vwCalculatorDC.selKw1.items = varKodeKertas;
    views.vwCalculatorDC.selKw2.items = varKodeKertas;
    views.vwCalculatorDC.selKw3.items = varKodeKertas;
    views.vwCalculatorDC.selKw4.items = varKodeKertas;
    views.vwCalculatorDC.selKw5.items = varKodeKertas;


    /*
    const varKodeWax = ['-', 'NON', 'IN', 'OUT', 'IN-OUT'];*/

    const varKodeWax = ['-', 'IN', 'IN-OUT', 'NON', 'OUT'];

    views.vwCalculatorDC.selWax.items = varKodeWax;
}


app.setVar('varBersihkanInputan', 0);


//app.setVar('LastViewName', views.vwCalculatorDC.name);


views.vwCalculatorDC.selTipe.itemIndex = 1;
views.vwCalculatorDC.selTipe.disabled = true;
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
//app.setVar("LastViewName", views.vwCalculatorDC.name);
      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwCalculatorLayer = Vue.component("vwCalculatorLayer", function (resolve, reject) {
  jQuery.get("app/views/html/vwCalculatorLayer.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwCalculatorLayer",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].headerBackButton;
                self.event = event;

//app.showView('vwCalculator');
app.replaceView('vwCalculator');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].headerHomeButton;
                self.event = event;

app.showSidebar();
////app.showView('mainView');


            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selTipe: {
            name: "selTipe",
            value: null,
            items: ["-", "Layer"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selTipe;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

// Place here the Javascript code to be executed in the "Change" event of the "selTipe" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List


            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblTipe: {
            name: "lblTipe",
            classes: "",
            input: "",
            title: "",
            text: "Tipe",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPanjang: {
            name: "lblPanjang",
            classes: "",
            input: "",
            title: "",
            text: "Panjang",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblLebar: {
            name: "lblLebar",
            classes: "",
            input: "",
            title: "",
            text: "Lebar",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selFlute: {
            name: "selFlute",
            value: null,
            items: ["-", "A", "B", "C", "E", "AB", "BC", "EC"],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 4,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selFlute;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);
if(self.value === '-')
{
 views.vwCalculatorLayer.selKw1.disabled = true;
 views.vwCalculatorLayer.selKw2.disabled = true
 views.vwCalculatorLayer.selKw3.disabled = true;
 views.vwCalculatorLayer.selKw4.disabled = true;
 views.vwCalculatorLayer.selKw5.disabled = true;
}
else if(self.value === 'A' || self.value === 'C')
{
 views.vwCalculatorLayer.selKw1.disabled = false;
 views.vwCalculatorLayer.selKw2.itemIndex = 0;
 views.vwCalculatorLayer.selKw2.disabled = true
 views.vwCalculatorLayer.selKw3.itemIndex = 0;
 views.vwCalculatorLayer.selKw3.disabled = true;
 views.vwCalculatorLayer.selKw4.disabled = false;
 views.vwCalculatorLayer.selKw5.disabled = false;
}
else if(self.value === 'B' || self.value === 'E')
{
 views.vwCalculatorLayer.selKw1.disabled = false;
 views.vwCalculatorLayer.selKw2.disabled = false;
 views.vwCalculatorLayer.selKw3.itemIndex = 0;
 views.vwCalculatorLayer.selKw3.disabled = true;
 views.vwCalculatorLayer.selKw4.itemIndex = 0;
 views.vwCalculatorLayer.selKw4.disabled = true;
 views.vwCalculatorLayer.selKw5.disabled = false;
}
else if(self.value === 'AB' || self.value === 'BC')
{
 views.vwCalculatorLayer.selKw1.disabled = false;
 views.vwCalculatorLayer.selKw2.disabled = false;
 views.vwCalculatorLayer.selKw3.disabled = false;
 views.vwCalculatorLayer.selKw4.disabled = false;
 views.vwCalculatorLayer.selKw5.disabled = false;
}
            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblFlute: {
            name: "lblFlute",
            classes: "",
            input: "",
            title: "",
            text: "Flute",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inOngkosKerja: {
            name: "inOngkosKerja",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 12,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inQty: {
            name: "inQty",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 13,
            readonly: false,
            min: 0,
            max: 9999999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inToleransi: {
            name: "inToleransi",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 14,
            readonly: false,
            min: 0,
            max: 100,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnHitung: {
            name: "btnHitung",
            classes: "",
            size: "md",
            title: "",
            tabIndex: 19,
            text: "Hitung",
            kind: "primary",
            outline: false,
            active: false,
            leftIcon: "fas fa-calculator",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].btnHitung;
                self.event = event;

//var varTipe = views.vwCalculatorLayer.selTipe.value;
var varTipe = 'Layer';

/*
if (varTipe === null || varTipe === '-')
{
   app.focusControl('selTipe');
   app.showAlert('Pilih tipe box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selTipe');
   return;
}*/


if (views.vwCalculatorLayer.selFlute.value === null || views.vwCalculatorLayer.selFlute.value === '-')
{
   app.focusControl('selFlute');
   app.showAlert('Pilih jenis fluting terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selFlute');
   return;
}


if (views.vwCalculatorLayer.inPanjang.value === '' || views.vwCalculatorLayer.inPanjang.value === 0){
   app.focusControl('inPanjang');
   app.showAlert('Masukkan panjang box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inPanjang');
   return;}
else{
   views.vwCalculatorLayer.inPanjang.value = Number(views.vwCalculatorLayer.inPanjang.value);}


if (views.vwCalculatorLayer.inLebar.value === '' || views.vwCalculatorLayer.inLebar.value === 0){
   app.focusControl('inLebar');
   app.showAlert('Masukkan lebar box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inLebar');
   return;}
else{
   views.vwCalculatorLayer.inLebar.value = Number(views.vwCalculatorLayer.inLebar.value);}

/*
if (views.vwCalculatorLayer.inTinggi.value === '' || views.vwCalculatorLayer.inTinggi.value === 0){
   app.focusControl('inTinggi');
   app.showAlert('Masukkan tinggi box terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('inTinggi');
   return;}
else{
   views.vwCalculatorLayer.inTinggi.value = Number(views.vwCalculatorLayer.inTinggi.value);}
*/

if (views.vwCalculatorLayer.selKw1.disabled === false && (views.vwCalculatorLayer.selKw1.value === null || views.vwCalculatorLayer.selKw1.value === '-'))
{
   app.focusControl('selKw1');
   app.showAlert('Pilih kwalitas/substance/lapisan 1 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw1');
   return;
}


if (views.vwCalculatorLayer.selKw2.disabled === false && (views.vwCalculatorLayer.selKw2.value === null || views.vwCalculatorLayer.selKw2.value === '-'))
{
   app.focusControl('selKw2');
   app.showAlert('Pilih kwalitas/substance/lapisan 2 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw2');
   return;
}


if (views.vwCalculatorLayer.selKw3.disabled === false && (views.vwCalculatorLayer.selKw3.value === null || views.vwCalculatorLayer.selKw3.value === '-'))
{
   app.focusControl('selKw3');
   app.showAlert('Pilih kwalitas/substance/lapisan 3 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw3');
   return;
}


if (views.vwCalculatorLayer.selKw4.disabled === false && (views.vwCalculatorLayer.selKw4.value === null || views.vwCalculatorLayer.selKw4.value === '-'))
{
   app.focusControl('selKw4');
   app.showAlert('Pilih kwalitas/substance/lapisan 4 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw4');
   return;
}


if (views.vwCalculatorLayer.selKw5.disabled === false && (views.vwCalculatorLayer.selKw5.value === null || views.vwCalculatorLayer.selKw5.value === '-'))
{
   app.focusControl('selKw5');
   app.showAlert('Pilih kwalitas/substance/lapisan 5 terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selKw5');
   return;
}


if (views.vwCalculatorLayer.inOngkosKerja.value === '' || views.vwCalculatorLayer.inOngkosKerja.value === null){
   views.vwCalculatorLayer.inOngkosKerja.value = 0;}
else{
   views.vwCalculatorLayer.inOngkosKerja.value = Number(views.vwCalculatorLayer.inOngkosKerja.value);}


if (views.vwCalculatorLayer.inQty.value === '' || views.vwCalculatorLayer.inQty.value === null){
   views.vwCalculatorLayer.inQty.value = 0;}
else{
   views.vwCalculatorLayer.inQty.value = Number(views.vwCalculatorLayer.inQty.value);}


if (views.vwCalculatorLayer.inToleransi.value === '' || views.vwCalculatorLayer.inToleransi.value === null){
   views.vwCalculatorLayer.inToleransi.value = 0;}
else if (views.vwCalculatorLayer.inToleransi.value > 100){
   views.vwCalculatorLayer.inToleransi.value = 100;}
else{
   views.vwCalculatorLayer.inToleransi.value = Number(views.vwCalculatorLayer.inToleransi.value);}


if (views.vwCalculatorLayer.selWax.value === null || views.vwCalculatorLayer.selWax.value === '-')
{
   app.focusControl('selWax');
   app.showAlert('Pilih wax terlebih dahulu !', 'PERHATIAN !', app.kind.warning);
   app.focusControl('selWax');
   return;
}


if (views.vwCalculatorLayer.inQtyPerlengkapan.value === '' || views.vwCalculatorLayer.inQtyPerlengkapan.value === null){
   views.vwCalculatorLayer.inQtyPerlengkapan.value = 1;}
else{
   views.vwCalculatorLayer.inQtyPerlengkapan.value = Number(views.vwCalculatorLayer.inQtyPerlengkapan.value);}


if (views.vwCalculatorLayer.inHargaLayer.value === '' || views.vwCalculatorLayer.inHargaLayer.value === null){
   views.vwCalculatorLayer.inHargaLayer.value = 0;}
else{
   views.vwCalculatorLayer.inHargaLayer.value = Number(views.vwCalculatorLayer.inHargaLayer.value);}


if(varTipe === 'Layer'){app.HitungLayer();}

//app.setVar('LastViewName', views.vwCalculatorLayer.name);
//app.setVar('BersihkanInputan', 0);
app.replaceView('vwResultLayer');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw1: {
            name: "lblKw1",
            classes: "",
            input: "",
            title: "",
            text: "Kw1",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw2: {
            name: "lblKw2",
            classes: "",
            input: "",
            title: "",
            text: "Kw2",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw3: {
            name: "lblKw3",
            classes: "",
            input: "",
            title: "",
            text: "Kw3",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw4: {
            name: "lblKw4",
            classes: "",
            input: "",
            title: "",
            text: "Kw4",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblKw5: {
            name: "lblKw5",
            classes: "",
            input: "",
            title: "",
            text: "Kw5",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblOngkosKerja: {
            name: "lblOngkosKerja",
            classes: "",
            input: "",
            title: "",
            text: "Ongkos",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblQty: {
            name: "lblQty",
            classes: "",
            input: "",
            title: "",
            text: "Qty",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblToleransi: {
            name: "lblToleransi",
            classes: "",
            input: "",
            title: "",
            text: "Toleransi",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblPersen: {
            name: "lblPersen",
            classes: "",
            input: "",
            title: "",
            text: "%",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inPanjang: {
            name: "inPanjang",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 5,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inLebar: {
            name: "inLebar",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 6,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw1: {
            name: "selKw1",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 7,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selKw1;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw2: {
            name: "selKw2",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 8,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selKw2;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw3: {
            name: "selKw3",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 9,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selKw3;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw4: {
            name: "selKw4",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 10,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selKw4;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selKw5: {
            name: "selKw5",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 11,
            hidden: false,
            disabled: true,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selKw5;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inQtyPerlengkapan: {
            name: "inQtyPerlengkapan",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 15,
            readonly: false,
            min: 1,
            max: 100,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblBagiDC: {
            name: "lblBagiDC",
            classes: "",
            input: "",
            title: "",
            text: "Qty Perlengkapan",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          selWax: {
            name: "selWax",
            value: null,
            items: [],
            itemIndex: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 16,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwCalculatorLayer"].selWax;
              self.event = event;
              self.itemIndex = self.items.indexOf(event.target.value);

            },
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblWax: {
            name: "lblWax",
            classes: "",
            input: "",
            title: "",
            text: "Wax",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          chkIncludePPN: {
            name: "chkIncludePPN",
            value: false,
            text: "Include PPN",
            classes: "",
            title: "",
            tabIndex: 17,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblHargaBox: {
            name: "lblHargaBox",
            classes: "",
            input: "",
            title: "",
            text: "Hrg Perl.",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          inHargaLayer: {
            name: "inHargaLayer",
            type: "number",
            value: 0,
            size: "sm",
            classes: "",
            title: "",
            placeholder: "0",
            tabIndex: 18,
            readonly: false,
            min: 0,
            max: 99999,
            step: 1,
            hidden: false,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.hideSidebar();


app.DisableBackButton();          //Disable back button


app.sidebar.items[0].disabled = false;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.info;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


app.RemoveHistoryBrowser();     //Remove History Browser


if(app.store.varBersihkanInputan == 1)
{
    app.BersihkanInputan();

    /*
    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125',
                          'K135', 'K150', 'K200', 'K275', 'K300', 'K440', 'M090', 'M110', 'M112',
                          'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W200'];*/

    const varKodeKertas = ['-', 'B110', 'B125', 'B135', 'B150', 'B200', 'B275', 'K110', 'K125', 'K135', 'K150', 'K186', 'K200', 'K275', 'K300', 'K400', 'K440', 'M090', 'M100', 'M110', 'M112', 'M125', 'M135', 'M150', 'M180', 'M200', 'W125', 'W140', 'W150', 'W170', 'W200', 'W250'];

    views.vwCalculatorLayer.selKw1.items = varKodeKertas;
    views.vwCalculatorLayer.selKw2.items = varKodeKertas;
    views.vwCalculatorLayer.selKw3.items = varKodeKertas;
    views.vwCalculatorLayer.selKw4.items = varKodeKertas;
    views.vwCalculatorLayer.selKw5.items = varKodeKertas;


    /*
    const varKodeWax = ['-', 'NON', 'IN', 'OUT', 'IN-OUT'];*/

    const varKodeWax = ['-', 'IN', 'IN-OUT', 'NON', 'OUT'];

    views.vwCalculatorLayer.selWax.items = varKodeWax;
}


app.setVar('varBersihkanInputan', 0);


//app.setVar('LastViewName', views.vwCalculatorLayer.name);


views.vwCalculatorLayer.selTipe.itemIndex = 1;
views.vwCalculatorLayer.selTipe.disabled = true;
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
//app.setVar("LastViewName", views.vwCalculatorLayer.name);
      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwResultBox = Vue.component("vwResultBox", function (resolve, reject) {
  jQuery.get("app/views/html/vwResultBox.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwResultBox",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnCetak: {
            name: "btnCetak",
            classes: "",
            size: "sm",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-print",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: true,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultBox"].btnCetak;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "btnCetak" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List

window.print();

Website2APK.printPage();

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultBox"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultBox"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultBox"].headerBackButton;
                self.event = event;

//app.replaceView(app.store.LastViewName); //TIDAK DIPAKAI KARENA JIKA DIBUKA DGN WEB, DIREFRESH, TOMBOL BACK TDK FUNGSI
app.replaceView('vwCalculatorBox');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultBox"].headerHomeButton;
                self.event = event;

app.showSidebar();
//app.showView('mainView');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          taResult: {
            name: "taResult",
            value: "",
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            readonly: true,
            hidden: true,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          image1: {
            name: "image1",
            url: "app/images/imgBoxA1.png",
            classes: "",
            description: "",
            title: "",
            imageFit: "cover",
            hidden: false,
            disabled: false,
            event: null,
            loadHandler: function () {},
            errorHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkLidah: {
            name: "lblUkLidah",
            classes: "",
            input: "",
            title: "",
            text: "##",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkP1: {
            name: "lblUkP1",
            classes: "",
            input: "",
            title: "",
            text: "##3#",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkL1: {
            name: "lblUkL1",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkP2: {
            name: "lblUkP2",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkL2: {
            name: "lblUkL2",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkF1: {
            name: "lblUkF1",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkT: {
            name: "lblUkT",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkF2: {
            name: "lblUkF2",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkPL: {
            name: "lblUkPL",
            classes: "",
            input: "",
            title: "",
            text: "Uk. Sheet P X L = #### X ####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblResult: {
            name: "lblResult",
            classes: "",
            input: "",
            title: "",
            text: "",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.DisableBackButton();


app.sidebar.items[0].disabled = true;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.light;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


if(app.store.varTipe === 'A0'){
    views.vwResultBox.image1.url = 'app/images/imgBoxA0.png'
    views.vwResultBox.lblUkLidah.text = app.store.varJ;
    views.vwResultBox.lblUkP1.text = app.store.varP1;
    views.vwResultBox.lblUkL1.text = app.store.varL1;
    views.vwResultBox.lblUkP2.text = app.store.varP2;
    views.vwResultBox.lblUkL2.text = app.store.varL2;
    views.vwResultBox.lblUkT.text = app.store.varT;
    views.vwResultBox.lblUkF1.text = app.store.varF1;
    views.vwResultBox.lblUkF2.text = "";//app.store.varF2;
    views.vwResultBox.lblUkPL.text = 'Uk.Sheet P X L = ' + app.store.varP + ' X ' + app.store.varL;}

else if(app.store.varTipe === 'A1'){
    views.vwResultBox.image1.url = 'app/images/imgBoxA1.png'
    views.vwResultBox.lblUkLidah.text = app.store.varJ;
    views.vwResultBox.lblUkP1.text = app.store.varP1;
    views.vwResultBox.lblUkL1.text = app.store.varL1;
    views.vwResultBox.lblUkP2.text = app.store.varP2;
    views.vwResultBox.lblUkL2.text = app.store.varL2;
    views.vwResultBox.lblUkT.text = app.store.varT;
    views.vwResultBox.lblUkF1.text = app.store.varF1;
    views.vwResultBox.lblUkF2.text = app.store.varF2;
    views.vwResultBox.lblUkPL.text = 'Uk.Sheet P X L = ' + app.store.varP + ' X ' + app.store.varL;}

else if(app.store.varTipe === 'A2'){
    views.vwResultBox.image1.url = 'app/images/imgBoxA1.png'
    views.vwResultBox.lblUkLidah.text = app.store.varJ;
    views.vwResultBox.lblUkP1.text = app.store.varP1;
    views.vwResultBox.lblUkL1.text = app.store.varL1;
    views.vwResultBox.lblUkP2.text = app.store.varP2;
    views.vwResultBox.lblUkL2.text = app.store.varL2;
    views.vwResultBox.lblUkT.text = app.store.varT;
    views.vwResultBox.lblUkF1.text = app.store.varF1;
    views.vwResultBox.lblUkF2.text = app.store.varF2;
    views.vwResultBox.lblUkPL.text = 'Uk.Sheet P X L = ' + app.store.varP + ' X ' + app.store.varL;}

else if(app.store.varTipe === 'A3'){
    views.vwResultBox.image1.url = 'app/images/imgBoxA1.png'
    views.vwResultBox.lblUkLidah.text = app.store.varJ;
    views.vwResultBox.lblUkP1.text = app.store.varP1;
    views.vwResultBox.lblUkL1.text = app.store.varL1;
    views.vwResultBox.lblUkP2.text = app.store.varP2;
    views.vwResultBox.lblUkL2.text = app.store.varL2;
    views.vwResultBox.lblUkT.text = app.store.varT;
    views.vwResultBox.lblUkF1.text = app.store.varF1;
    views.vwResultBox.lblUkF2.text = app.store.varF2;
    views.vwResultBox.lblUkPL.text = 'Uk.Sheet P X L = ' + app.store.varP + ' X ' + app.store.varL;}


//views.vwResultBox.taResult.value = app.store.varResult;
//views.vwResultBox.lblResult.text = app.store.varResult;

/*
var varResult = app.store.varResult;
views.vwResultBox.lblResult.text = varResult.replace('\n', '<br/>');
*/
views.vwResultBox.lblResult.text = app.strReplaceAll(app.store.varResult, '\n', '<br />');
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwResultSheet = Vue.component("vwResultSheet", function (resolve, reject) {
  jQuery.get("app/views/html/vwResultSheet.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwResultSheet",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          image1: {
            name: "image1",
            url: "app/images/imgSheetLayer.png",
            classes: "",
            description: "",
            title: "",
            imageFit: "cover",
            hidden: false,
            disabled: false,
            event: null,
            loadHandler: function () {},
            errorHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnCetak: {
            name: "btnCetak",
            classes: "",
            size: "sm",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-print",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: true,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultSheet"].btnCetak;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "btnCetak" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List

window.print();

Website2APK.printPage();

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultSheet"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultSheet"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultSheet"].headerBackButton;
                self.event = event;

//app.replaceView(app.store.LastViewName); //TIDAK DIPAKAI KARENA JIKA DIBUKA DGN WEB, DIREFRESH, TOMBOL BACK TDK FUNGSI
app.replaceView('vwCalculatorSheet');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultSheet"].headerHomeButton;
                self.event = event;

app.showSidebar();
//app.showView('mainView');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          taResult: {
            name: "taResult",
            value: "",
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            readonly: true,
            hidden: true,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblResult: {
            name: "lblResult",
            classes: "",
            input: "",
            title: "",
            text: "",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkP: {
            name: "lblUkP",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkL: {
            name: "lblUkL",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.DisableBackButton();


app.sidebar.items[0].disabled = true;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.light;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;

if(app.store.varTipe === 'SH'){
    views.vwResultSheet.image1.url = 'app/images/imgSheetLayer.png';}
else if(app.store.varTipe === 'SHCR'){
    views.vwResultSheet.image1.url = 'app/images/imgShcr.png';}

views.vwResultSheet.lblUkP.text = app.store.varP;
views.vwResultSheet.lblUkL.text = app.store.varL;


//views.vwResultBox.taResult.value = app.store.varResult;
//views.vwResultBox.lblResult.text = app.store.varResult;

/*
var varResult = app.store.varResult;
views.vwResultBox.lblResult.text = varResult.replace('\n', '<br/>');
*/
views.vwResultSheet.lblResult.text = app.strReplaceAll(app.store.varResult, '\n', '<br />');
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwResultDC = Vue.component("vwResultDC", function (resolve, reject) {
  jQuery.get("app/views/html/vwResultDC.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwResultDC",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          image1: {
            name: "image1",
            url: "app/images/imgDc.png",
            classes: "",
            description: "",
            title: "",
            imageFit: "cover",
            hidden: false,
            disabled: false,
            event: null,
            loadHandler: function () {},
            errorHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnCetak: {
            name: "btnCetak",
            classes: "",
            size: "sm",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-print",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: true,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultDC"].btnCetak;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "btnCetak" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List

window.print();

Website2APK.printPage();

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultDC"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultDC"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultDC"].headerBackButton;
                self.event = event;

//app.replaceView(app.store.LastViewName); //TIDAK DIPAKAI KARENA JIKA DIBUKA DGN WEB, DIREFRESH, TOMBOL BACK TDK FUNGSI
app.replaceView('vwCalculatorDC');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultDC"].headerHomeButton;
                self.event = event;

app.showSidebar();
//app.showView('mainView');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          taResult: {
            name: "taResult",
            value: "",
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            readonly: true,
            hidden: true,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblResult: {
            name: "lblResult",
            classes: "",
            input: "",
            title: "",
            text: "",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkP: {
            name: "lblUkP",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkL: {
            name: "lblUkL",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.DisableBackButton();


app.sidebar.items[0].disabled = true;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.light;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


views.vwResultDC.lblUkP.text = app.store.varP;
views.vwResultDC.lblUkL.text = app.store.varL;


//views.vwResultBox.taResult.value = app.store.varResult;
//views.vwResultBox.lblResult.text = app.store.varResult;

/*
var varResult = app.store.varResult;
views.vwResultBox.lblResult.text = varResult.replace('\n', '<br/>');
*/
views.vwResultDC.lblResult.text = app.strReplaceAll(app.store.varResult, '\n', '<br />');
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


window.appViews.vwResultLayer = Vue.component("vwResultLayer", function (resolve, reject) {
  jQuery.get("app/views/html/vwResultLayer.html", function (response) {
    resolve({
      props: ["app"],
      template: response,
      data: function () {
        return {
          name: "vwResultLayer",
          classes: "",
          transitionName: "",
          transitionMode: "out-in",
          inAnimation: "fadeInRight",
          outAnimation: "fadeOutRight",
          event: null,
          image1: {
            name: "image1",
            url: "app/images/imgSheetLayer.png",
            classes: "",
            description: "",
            title: "",
            imageFit: "cover",
            hidden: false,
            disabled: false,
            event: null,
            loadHandler: function () {},
            errorHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          container1: {
            name: "container1",
            classes: "",
            title: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          btnCetak: {
            name: "btnCetak",
            classes: "",
            size: "sm",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-print",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: true,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultLayer"].btnCetak;
                self.event = event;


// Place here the Javascript code to be executed in the "Click" event of the "btnCetak" visual native control
// Press the F1 key to get more information about this specific event
// Press the CTRL + SPACE shortcut to show the Editor Quick Code List

window.print();

Website2APK.printPage();

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHtml: {
            name: "headerHtml",
            classes: "header-html mt-2 text-center",
            title: "",
            hidden: false,
            event: null,
            swipeRightHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultLayer"].headerHtml;
              self.event = event;

            },
            swipeLeftHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultLayer"].headerHtml;
              self.event = event;

            },
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerBackButton: {
            name: "headerBackButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-arrow-left",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultLayer"].headerBackButton;
                self.event = event;

//app.replaceView(app.store.LastViewName); //TIDAK DIPAKAI KARENA JIKA DIBUKA DGN WEB, DIREFRESH, TOMBOL BACK TDK FUNGSI
app.replaceView('vwCalculatorLayer');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          headerHomeButton: {
            name: "headerHomeButton",
            classes: "",
            size: "md",
            title: "",
            tabIndex: -1,
            text: "",
            kind: "light",
            outline: false,
            active: false,
            leftIcon: "fas fa-bars",
            rightIcon: "",
            leftBadge: "",
            leftBadgeKind: "light",
            leftBadgePilled: false,
            rightBadge: "",
            rightBadgeKind: "light",
            rightBadgePilled: false,
            hidden: false,
            disabled: false,
            event: null,
            blurHandler: function () {},
            focusHandler: function () {},

            clickHandler: function (event) {
              var
                view = app._getCurrentView(),
                views = app._getLoadedViews(),
                frames = app._getLoadedFrames(),
                dialogs = app._getLoadedDialogs(),
                self = views["vwResultLayer"].headerHomeButton;
                self.event = event;

app.showSidebar();
//app.showView('mainView');

            },
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          taResult: {
            name: "taResult",
            value: "",
            size: "sm",
            classes: "",
            title: "",
            placeholder: "",
            tabIndex: 3,
            readonly: true,
            hidden: true,
            disabled: false,
            event: null,
            changeHandler: function () {},
            cutHandler: function () {},
            copyHandler: function () {},
            pasteHandler: function () {},
            blurHandler: function () {},
            focusHandler: function () {},
            clickHandler: function () {},
            dblclickHandler: function () {},
            keyupHandler: function () {},
            keydownHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblResult: {
            name: "lblResult",
            classes: "",
            input: "",
            title: "",
            text: "",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkP: {
            name: "lblUkP",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          },
          lblUkL: {
            name: "lblUkL",
            classes: "",
            input: "",
            title: "",
            text: "####",
            leftIcon: "",
            rightIcon: "",
            hidden: false,
            event: null,
            clickHandler: function () {},
            dblclickHandler: function () {},
            mouseupHandler: function () {},
            mousedownHandler: function () {},
            mousemoveHandler: function () {},
            mouseenterHandler: function () {},
            mouseleaveHandler: function () {},
            contextmenuHandler: function () {}
          }
        };
      },
      activated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;
          app._setViewEvents(this);
app.DisableBackButton();


app.sidebar.items[0].disabled = true;             //BERSIHKAN INPUTAN
app.sidebar.items[0].kind = app.kind.light;
app.sidebar.items[1].disabled = true;             //REFRESH PAGE
app.sidebar.items[1].kind = app.kind.light;
app.sidebar.items[2].disabled = false;             //PRINT
app.sidebar.items[2].kind = app.kind.info;
app.sidebar.items[3].disabled = true;             //SHARE
app.sidebar.items[3].kind = app.kind.light;


views.vwResultLayer.lblUkP.text = app.store.varP;
views.vwResultLayer.lblUkL.text = app.store.varL;


//views.vwResultBox.taResult.value = app.store.varResult;
//views.vwResultBox.lblResult.text = app.store.varResult;

/*
var varResult = app.store.varResult;
views.vwResultLayer.lblResult.text = varResult.replace('\n', '<br/>');
*/
views.vwResultLayer.lblResult.text = app.strReplaceAll(app.store.varResult, '\n', '<br />');
      },
      deactivated: function () {
        var
          view = this,
          self = this,
          views = app._getLoadedViews(),
          frames = app._getLoadedFrames(),
          dialogs = app._getLoadedDialogs();
        view.event = null;

      },
      methods: {
        clickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        dblclickHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseupHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousedownHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mousemoveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseenterHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        mouseleaveHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        contextmenuHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeRightHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        },
        swipeLeftHandler: function (event) {
          var
            view = this,
            self = this,
            views = app._getLoadedViews(),
            frames = app._getLoadedFrames(),
            dialogs = app._getLoadedDialogs();
          view.event = event;

        }
      }
    });
  });
});


Vue.filter('uppercase', function (value) {
  if (value) {
    value = value.toString();
    return value.toUpperCase();
  }
});

Vue.filter('lowercase', function (value) {
  if (value) {
    value = value.toString();
    return value.toLowerCase();
  }
});

window.appStore = new Vuex.Store({
  state: {}
});

window.app = new Vue({

  router: new VueRouter({routes: [
    
    { path: '/vwMain', alias: '*', name: 'vwMain', component: window.appViews.vwMain, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwDashboard', name: 'vwDashboard', component: window.appViews.vwDashboard, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwDashboardTotalTonnage', name: 'vwDashboardTotalTonnage', component: window.appViews.vwDashboardTotalTonnage, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwDashboardSalesTonnage', name: 'vwDashboardSalesTonnage', component: window.appViews.vwDashboardSalesTonnage, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwDashboardDailyTonnage', name: 'vwDashboardDailyTonnage', component: window.appViews.vwDashboardDailyTonnage, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwCalculator', name: 'vwCalculator', component: window.appViews.vwCalculator, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwCalculatorBox', name: 'vwCalculatorBox', component: window.appViews.vwCalculatorBox, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwCalculatorSheet', name: 'vwCalculatorSheet', component: window.appViews.vwCalculatorSheet, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwCalculatorDC', name: 'vwCalculatorDC', component: window.appViews.vwCalculatorDC, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwCalculatorLayer', name: 'vwCalculatorLayer', component: window.appViews.vwCalculatorLayer, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwResultBox', name: 'vwResultBox', component: window.appViews.vwResultBox, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwResultSheet', name: 'vwResultSheet', component: window.appViews.vwResultSheet, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwResultDC', name: 'vwResultDC', component: window.appViews.vwResultDC, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } },
    { path: '/vwResultLayer', name: 'vwResultLayer', component: window.appViews.vwResultLayer, props: function (route) { app.query = $.isEmptyObject(route.query) ? false : route.query; } }
  ]}),

  created: function () {
    window.app = this;
	this._setupDialogs();
    this._setupAppHtml();
    this._setupAppEvents();
    this._setupAppVariables();
    this._setupAppPlugins();
    this._setupCordovaPlugins();
  },

  mounted: function () {
    app.sidebar.header = app.name;			
  },

  data: function () {

    return {
      event: null,
      error: null,

      
      id: "com.sps.sma",
      version: "1.0.5",
      name: "Supracor Mobile Application",
      shortName: "sma",
      description: "Supracor Mobile Application",
      authorName: "IEC",
      authorEmail: "IEC",
      authorUrl: "www.supracor.co.id",
      language: "en",
      languageName: "English",
      textDirection: "ltr",
      style: "scaled",
      buildNumber: 105,
      theme: "default",
      themes: ["default"],
      sidebar: {
        item: {
          index: -1,
          subindex: -1
        },
        header: "",
        direction: "left",
        headerKind: "primary",
        headerAlign: "left",
        imageUrl: "",
        items: [
  {
    "text": "Clear Input",
    "kind": "info",
    "class": "",
    "icon": "far fa-times-circle",
    "actived": false,
    "disabled": false,
    "items": []
  },
  {
    "text": "Refresh",
    "kind": "info",
    "class": "",
    "icon": "fas fa-redo",
    "actived": false,
    "disabled": false,
    "items": []
  },
  {
    "text": "Print",
    "kind": "info",
    "class": "",
    "icon": "fas fa-print",
    "actived": false,
    "disabled": true,
    "items": []
  },
  {
    "text": "Share",
    "kind": "info",
    "class": "",
    "icon": "fas fa-share-alt",
    "actived": false,
    "disabled": true,
    "items": []
  },
  {
    "text": "About",
    "kind": "info",
    "class": "",
    "icon": "fas fa-info",
    "actived": false,
    "disabled": false,
    "items": []
  },
  {
    "text": "Exit",
    "kind": "info",
    "class": "",
    "icon": "far fa-window-close",
    "actived": false,
    "disabled": false,
    "items": []
  }
],
        itemClickHandler: this._appEventOnSidebarItemClick,
        headerClickHandler: this._appEventOnSidebarHeaderClick
      },
      alert: {
        body: "",
        kind: "",
        title: "",
        buttons: [],
        closeCallback: function () {}
      },
      internal: {
        dialogs: [],
        lastSound: null,
        activeDialog: null,
        dabdialogs: [],
        defaultLanguage: "en",
      },
    };
  },

  computed: {
    
    store: function () {
      return window.appStore.state;
    },
    
    viewTransitionName: function () {
      return app._getCurrentView().transitionName !== '' ? 'name' : null;
    },
    
    viewTransitionMode: function () {
      return app._getCurrentView().transitionMode !== '' ? 'mode' : null;
    },
    
    viewInAnimation: function () {
      return app._getCurrentView().inAnimation !== '' ? 'enter-active-class' : null;
    },
    
    viewOutAnimation: function () {
      return app._getCurrentView().outAnimation !== '' ? 'leave-active-class' : null;
    }    
  },

  methods: {

    // Public app variables related methods

    setVar: function (varName, varValue) {
      this.$set(this.store, varName, varValue);
    },

    // Public app views related methods

    showView: function (viewName) {
      this.$router.push(viewName);
    },

    replaceView: function (viewName) {
      this.$router.replace(viewName);
    },

    // Public app dialogs related methods

    showDialog: function (dialogName, shownCallback, hiddenCallback) {

      var 
	    modalEl = document.getElementById(dialogName);

      var 
	    modal = new bootstrap.Modal(modalEl, {
          keyboard: false,
          backdrop: 'static'
        });
	  
      modal.show();

      if (typeof shownCallback === 'function') {
        modalEl.addEventListener('shown.bs.modal', shownCallback, { once: true });
      }
      if (typeof hiddenCallback === 'function') {
        modalEl.addEventListener('hidden.bs.modal', hiddenCallback, { once: true });
      }
    },

    hideDialog: function (dialogName) {
      var elem = window.document.getElementById(dialogName);
      var modal = bootstrap.Modal.getInstance(elem);
      modal.hide();		  
    },

    hideDialogs: function () {
	  var modals = window.document.querySelectorAll('.app-dialog.modal');
	  for (var i = 0; i < modals.length; i++) {
	    var modal = bootstrap.Modal.getInstance(modals[i]);
		modal.hide();
	  }
    },
	
	// Public app alert related methods
	
	showAlert: function (body, title, kind, buttons, closeCallback) {
		
      app.alert.kind = kind || '';
      app.alert.title = title || '';
      app.alert.body = body || '';
      app.alert.buttons = buttons || false;
      app.alert.closeCallback = closeCallback || function () {};		

	  var 
	    modal = new bootstrap.Modal(window.document.getElementById('dab-alert-modal'), {
          keyboard: false,
		  backdrop: 'static'		  
	    });
		
	  var 
	    elem = window.document.getElementById('dab-alert-modal');
		
      elem.addEventListener('hidePrevented.bs.modal', function () {
		if (!app.alert.buttons || app.alert.buttons.length === 0) {
	      modal.hide();		  
		}  
      }, { once: true });
	  
      modal.show(); 	
	},	
	
	hideAlert: function () {
	  var elem = window.document.getElementById('dab-alert-modal');	
	  var modal = bootstrap.Modal.getInstance(elem);
	  modal.hide();
	},
	
	// Public app sidebar related methods
	
	showSidebar: function () {
      $('#dab-sidebar').addClass('active');
      $('#dab-sidebar-overlay').addClass('active');		
	},
	
	hideSidebar: function () {
      $('#dab-sidebar').removeClass('active');
      $('#dab-sidebar-overlay').removeClass('active');		
	},	
	
 	sidebarIsVisible: function () {
      return $('#dab-sidebar').hasClass('active');		
	},
	
 	sidebarSetDirection: function (direction) {
	  if (app.sidebar.direction === direction) {
	    return app.sidebar.direction;	  
	  }		  
      app.sidebar.direction = direction;
      if (direction === 'right') {
        var 
          css = '#dab-sidebar { left: initial; right: -280px; }\
		         #dab-sidebar.active { left: initial; right: 0; }',
          style = document.createElement('style');
        document.head.appendChild(style);
        style.type = 'text/css';
	    style.id = 'sidebar-stylesheet';
        style.appendChild(document.createTextNode(css));		
	  } else {
	    if ($('#sidebar-stylesheet').length > 0) {
          $('#sidebar-stylesheet').remove();
		}	  
	  }
	  return app.sidebar.direction; 
	},	

    // Public app toasts related methods

    showToast: function (text, hideMsecs, kind, title,
     subtitle, clickCallback, dismissCallback, payload) {
      var
        toastId = this.randomStr(),
        toasts = this._getToastsComponent();
      toasts.toasts.push({
        "text": text,
        "id": toastId,
        "title": title || '',
        "kind": kind || 'light',
        "payload": payload || null,
        "subtitle": subtitle || '',
        "clickCallback": clickCallback || function () {},
        "dismissCallback": dismissCallback || function () {}
      });
      if (hideMsecs) {
        window.setTimeout(function () {
          for (var i in toasts.toasts) {
            if (toasts.toasts[i].id === toastId) {
              toasts.toasts.splice(i, 1);
            }
          }
        }, hideMsecs);
      }
      return toastId;
    },

    hideToast: function (toastId) {
      var
        toasts = this._getToastsComponent();
      for (var i in toasts.toasts) {
        if (toasts.toasts[i].id === toastId) {
          toasts.toasts.splice(i, 1);
        }
      }
    },

    hideToasts: function () {
      var
        toasts = this._getToastsComponent();
      toasts.toasts = [];
    },

    getToast: function (toastId) {
      var
        toasts = this._getToastsComponent();
      for (var i in toasts.toasts) {
        if (toasts.toasts[i].id === toastId) {
          return toasts.toasts[i];
        }
      }
      return null;
    },

    getToasts: function () {
      var
        toasts = this._getToastsComponent();
      return toasts.toasts;
    },
	
	// Public app local storage related methods
	
	setOption: function (key, value) {
      return localStorage.setItem(key, value);		
	},
	
	getOption: function (key, defaultValue) {
      return localStorage.getItem(key) !== null ? 
	   localStorage.getItem(key) : defaultValue;		
	},

	removeOption: function (key) {
      return localStorage.removeItem(key);
	},	
	
	clearOptions: function () {
      return localStorage.clear();
	},		

    // Public app controls related methods

    focusControl: function (controlName) {
      $('#' + controlName).focus();
    },

    // Public app themes related methods

    setAppTheme: function (themeName) {
      var
	    lowerThemeName = themeName.toLowerCase();
	  
      if (this.themes.indexOf(lowerThemeName) === -1) {
	    return false;		  
	  }	  

      $('body').removeClass(this.theme);
      this.theme = lowerThemeName;      	  
      $('#app-theme').attr('href', 'app/styles/' + lowerThemeName + '.css');
	  $('body').addClass(this.theme);	  	  
	  return lowerThemeName;
    },

    setAppFixedStyle: function () {
      this.style = 'fixed';
      $('#app-style').attr('href', 'app/styles/fixed.css');
    },

    setAppScaledStyle: function () {
      this.style = 'scaled';
      $('#app-style').attr('href', 'app/styles/scaled.css');
    },

    setAppTextDirection: function (textDirection) {
      var
        html = document.getElementsByTagName('html')[0];
      this.textDirection = textDirection;
      html.setAttribute('dir', textDirection);
    },
	
	getAppColorScheme: function() {
	  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';	
	},

    // Public app device related methods

    setViewReadyForDeviceKeyboard: function () {
	  var
	    self = this;
      document.addEventListener('deviceready', function () {
        $('#' + self._getCurrentView().name).css({
          "margin-top": '0px',
          "height": window.innerHeight + 'px'
        });		  
	  });	
    },
	
    setDialogReadyForDeviceKeyboard: function () {
	  var
	    self = this;
      document.addEventListener('deviceready', function () {
        $('#' + self._getCurrentView().name + ' .modal-content').css({
          "margin-top": '0px',
          "height": window.innerHeight + 'px'
        });		  
	  });	
    },	

    // Public app Web Extensions related methods

    webExtensionSendMessageToActiveTab: function (message, callback) {
      if (window.chrome) {
        chrome.tabs.query({active: true, currentWindow: true}, function (tabs) {
          chrome.tabs.sendMessage(tabs[0].id, message, callback);
        });
      }
    },
	
    webExtensionSendMessageToAllTabs: function (message, callback) {
      if (window.chrome) {
        chrome.tabs.query({}, function(tabs) {
          for (var i=0; i<tabs.length; ++i) {
            chrome.tabs.sendMessage(tabs[i].id, message, callback);
          }
        });
      }
    },	

    // Public app strings related methods

    strLen: function (text) {
      return text.length;
    },

    trimStr: function (text) {
      return text.trim();
    },

    lowerCase: function (text) {
      return text.toLowerCase();
    },

    upperCase: function (text) {
      return text.toUpperCase();
    },

    strSearch: function (text, query) {
      return text.search(query);
    },

    subStr: function (text, start, count) {
      return text.substr(start, count);
    },

    strReplace: function (text, from, to) {
      return text.replace(from, to);
    },

    strReplaceAll: function (text, from, to) {
      return text.split(from).join(to);
    },

    splitStr: function (text, separator, limit) {
      return text.split(separator, limit);
    },

    strToBase64: function (text) {
      return window.Base64.encode(text);
    },

    base64ToStr: function (text) {
      return window.Base64.decode(text);
    },

    serialize: function (value) {
      return JSON.stringify(value);
    },

    unserialize: function (text) {
      return JSON.parse(text);
    },

    randomStr: function (length) {
      var
        result = '',
        aLength = length || 10,
        charsMap = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
        mapLength = charsMap.length;
      for (var i = 0; i < aLength; i++) {
        result += charsMap.charAt(Math.floor(Math.random() * mapLength));
      }
      return result;
    },
	
	// Public app numbers related methods
	
	randomNum: function (maxNum) {
	  maxNum = maxNum || 100;
	  return Math.floor(Math.random() * maxNum);	
	},

    // Public app sound related methods

    beep: function () {
      this.playSound(
        'app/audios/beep/beep.mp3',
        'app/audios/beep/beep.ogg'
      );
    },

    playSound: function (mp3Url, oggUrl) {
      if (this.internal.lastSound === null) {
        this.internal.lastSound = new Audio();
      }
      if (this.internal.lastSound.canPlayType('audio/ogg') !== '') {
        this.internal.lastSound.src = oggUrl;
        this.internal.lastSound.type = 'audio/ogg';
      } else {
        this.internal.lastSound.src = mp3Url;
        this.internal.lastSound.type = 'audio/mpeg';		  
      }
      this.internal.lastSound.play();
	  return this.internal.lastSound;
    },

    stopSound: function () {
      this.internal.lastSound.pause();
      this.internal.lastSound.currentTime = 0;
    },
	
	// Public app resources related methods
	
	resource: function (name) {
      if (!window.appLangs[this.language]) {
        return window.appLangs[this.internal.defaultLanguage].resources[name];
      } else {
        return window.appLangs[this.language]['resources'][name] !== undefined ?
          window.appLangs[this.language]['resources'][name] :
		  window.appLangs[this.internal.defaultLanguage].resources[name];
      }
	},

    // Public app languages related methods

    translateView: function () {
      return this._translateView();
	},
	
	getLanguages: function () {
	  var
	    result = [];
	  for (var i in window.appLangs) {
	    result.push({code: i, name: window.appLangs[i].language.name});	  
	  }  	
	  return result;
	},
	
	getLanguagesNames: function () {
	  var
        result = [];	  
      for (var i in window.appLangs) {
	    result.push(window.appLangs[i].language.name);	  
	  }
	  return result;
	},	
	
	getLanguagesCodes: function () {
	  var
        result = [];	  
      for (var i in window.appLangs) {
	    result.push(i);	  
	  }
	  return result;
	},		
	
	getLanguageCodeFromName: function (name) {
	  var
        result = '';	  
      for (var i in window.appLangs) {
	    if (window.appLangs[i].language.name === name) {
		  result = i;
          break;		  
		}	  
	  }
	  return result;
	},	
	
	getLanguageNameFromCode: function (code) {
	  var
        result = '';	  
      for (var i in window.appLangs) {
	    if (i === code) {
		  result = window.appLangs[i].language.name;
          break;		  
		}	  
	  }
	  return result;
	},

    
    BersihkanInputan: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
if(app.store.varNextViewName == 'vwCalculatorBox')
{
    views.vwCalculatorBox.selTipe.itemIndex = 0;
    views.vwCalculatorBox.selFlute.itemIndex = 0;

    views.vwCalculatorBox.inPanjang.value = '';
    views.vwCalculatorBox.inLebar.value = '';
    views.vwCalculatorBox.inTinggi.value = '';

    views.vwCalculatorBox.selKw1.disabled = true;
    views.vwCalculatorBox.selKw2.disabled = true;
    views.vwCalculatorBox.selKw3.disabled = true;
    views.vwCalculatorBox.selKw4.disabled = true;
    views.vwCalculatorBox.selKw5.disabled = true;

    views.vwCalculatorBox.selKw1.itemIndex = 0;
    views.vwCalculatorBox.selKw2.itemIndex = 0;
    views.vwCalculatorBox.selKw3.itemIndex = 0;
    views.vwCalculatorBox.selKw4.itemIndex = 0;
    views.vwCalculatorBox.selKw5.itemIndex = 0;
    views.vwCalculatorBox.selKw5.itemIndex = 0;

    views.vwCalculatorBox.inOngkosKerja.value = '';
    views.vwCalculatorBox.inQty.value = '';
    views.vwCalculatorBox.inToleransi.value = '';

    views.vwCalculatorBox.chkIncludePPN.value = false;
    views.vwCalculatorBox.selWax.itemIndex = 0;

    views.vwCalculatorBox.inHargaBox.value = '';
}

//else if(app.store.varNextViewName == app.vwCalculatorSheet.name) /KADANG BISA KADANG GAK
else if(app.store.varNextViewName == 'vwCalculatorSheet')
{
    views.vwCalculatorSheet.selTipe.itemIndex = 0;
    views.vwCalculatorSheet.selFlute.itemIndex = 0;

    views.vwCalculatorSheet.inPanjang.value = '';
    views.vwCalculatorSheet.inLebar.value = '';

    views.vwCalculatorSheet.selKw1.disabled = true;
    views.vwCalculatorSheet.selKw2.disabled = true;
    views.vwCalculatorSheet.selKw3.disabled = true;
    views.vwCalculatorSheet.selKw4.disabled = true;
    views.vwCalculatorSheet.selKw5.disabled = true;

    views.vwCalculatorSheet.selKw1.itemIndex = 0;
    views.vwCalculatorSheet.selKw2.itemIndex = 0;
    views.vwCalculatorSheet.selKw3.itemIndex = 0;
    views.vwCalculatorSheet.selKw4.itemIndex = 0;
    views.vwCalculatorSheet.selKw5.itemIndex = 0;

    views.vwCalculatorSheet.inHargaIndex.value = '';
    views.vwCalculatorSheet.inQty.value = '';
    views.vwCalculatorSheet.inToleransi.value = '';
    views.vwCalculatorSheet.inPotongan.value = '';

    views.vwCalculatorSheet.chkIncludePPN.value = false;
    views.vwCalculatorSheet.selWax.itemIndex = 0;

    views.vwCalculatorSheet.inHargaSheet.value = '';
}

else if(app.store.varNextViewName == 'vwCalculatorDC')
{
    views.vwCalculatorDC.selTipe.itemIndex = 1;
    views.vwCalculatorDC.selFlute.itemIndex = 0;

    views.vwCalculatorDC.inPanjang.value = '';
    views.vwCalculatorDC.inLebar.value = '';

    views.vwCalculatorDC.selKw1.disabled = true;
    views.vwCalculatorDC.selKw2.disabled = true;
    views.vwCalculatorDC.selKw3.disabled = true;
    views.vwCalculatorDC.selKw4.disabled = true;
    views.vwCalculatorDC.selKw5.disabled = true;

    views.vwCalculatorDC.selKw1.itemIndex = 0;
    views.vwCalculatorDC.selKw2.itemIndex = 0;
    views.vwCalculatorDC.selKw3.itemIndex = 0;
    views.vwCalculatorDC.selKw4.itemIndex = 0;
    views.vwCalculatorDC.selKw5.itemIndex = 0;

    views.vwCalculatorDC.inOngkosKerja.value = '';
    views.vwCalculatorDC.inQty.value = '';
    views.vwCalculatorDC.inToleransi.value = '';
    views.vwCalculatorDC.inBagiDC.value = '';

    views.vwCalculatorDC.chkIncludePPN.value = false;
    views.vwCalculatorDC.selWax.itemIndex = 0;

    views.vwCalculatorDC.inHargaBox.value = '';
}

else if(app.store.varNextViewName == 'vwCalculatorLayer')
{
    views.vwCalculatorLayer.selTipe.itemIndex = 1;
    views.vwCalculatorLayer.selFlute.itemIndex = 0;

    views.vwCalculatorLayer.inPanjang.value = '';
    views.vwCalculatorLayer.inLebar.value = '';

    views.vwCalculatorLayer.selKw1.disabled = true;
    views.vwCalculatorLayer.selKw2.disabled = true;
    views.vwCalculatorLayer.selKw3.disabled = true;
    views.vwCalculatorLayer.selKw4.disabled = true;
    views.vwCalculatorLayer.selKw5.disabled = true;

    views.vwCalculatorLayer.selKw1.itemIndex = 0;
    views.vwCalculatorLayer.selKw2.itemIndex = 0;
    views.vwCalculatorLayer.selKw3.itemIndex = 0;
    views.vwCalculatorLayer.selKw4.itemIndex = 0;
    views.vwCalculatorLayer.selKw5.itemIndex = 0;

    views.vwCalculatorLayer.inOngkosKerja.value = '';
    views.vwCalculatorLayer.inQty.value = '';
    views.vwCalculatorLayer.inToleransi.value = '';
    views.vwCalculatorLayer.inQtyPerlengkapan.value = '1';

    views.vwCalculatorLayer.chkIncludePPN.value = false;
    views.vwCalculatorLayer.selWax.itemIndex = 0;

    views.vwCalculatorLayer.inHargaLayer.value = '';
}
    },

    DisableBackButton: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
//--- DISABLED BACK TO PREVIOUS PAGE -------------------------------------------------------------------
history.pushState(null, null, location.href);
window.onpopstate = function () {history.go(1);}
//--- DISABLED BACK TO PREVIOUS PAGE -------------------------------------------------------------------


//--- DISABLED REFRESH CURRENT PAGE --------------------------------------------------------------------
window.onbeforeunload = function () {return false;}    //KATANYA BISA :D
event.preventDefault();                                //KATANYA BISA :D
//--- DISABLED REFRESH CURRENT PAGE --------------------------------------------------------------------
    },

    RemoveHistoryBrowser: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
/*
function Navigate(){
    window.location = '/';
    //window.location.replace("your link");
    window.location.replace("vwMain.html");
    document.location.replace("/Exercises#nocache");
    return false;
}
*/
//window.location.replace("app/views/html/vwMain.html");
//window.location.replace("/");
//window.location.replace("");
//app.showAlert("testN");


    },

    HitungBoxA1: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
app.setVar('varTipe', views.vwCalculatorBox.selTipe.value);

var varFlute = views.vwCalculatorBox.selFlute.value;
app.setVar('varFlute', varFlute);

var varPanjang = parseInt(views.vwCalculatorBox.inPanjang.value);
var varLebar = parseInt(views.vwCalculatorBox.inLebar.value);
var varTinggi = parseInt(views.vwCalculatorBox.inTinggi.value);

app.setVar('varPanjang', varPanjang);
app.setVar('varLebar', varLebar);
app.setVar('varTinggi', varTinggi);


//--- CARI KWALITAS ---------------------------------------------------------------------------------
var varKw1 = views.vwCalculatorBox.selKw1.value;
var varKw2 = views.vwCalculatorBox.selKw2.value;
var varKw3 = views.vwCalculatorBox.selKw3.value;
var varKw4 = views.vwCalculatorBox.selKw4.value;
var varKw5 = views.vwCalculatorBox.selKw5.value;

app.setVar('varKw1', varKw1);
app.setVar('varKw2', varKw2);
app.setVar('varKw3', varKw3);
app.setVar('varKw4', varKw4);
app.setVar('varKw5', varKw5);

var varKwAll = '';

if(varKw1 != null && varKw1 != '-'){varKwAll = varKw1;}
if(varKw2 != null && varKw2 != '-'){varKwAll += ' / ' + varKw2;}
if(varKw3 != null && varKw3 != '-'){varKwAll += ' / ' + varKw3;}
if(varKw4 != null && varKw4 != '-'){varKwAll += ' / ' + varKw4;}
if(varKw5 != null && varKw5 != '-'){varKwAll += ' / ' + varKw5;}

app.setVar('varKwAll', varKwAll);
//--- CARI KWALITAS --------------------------------------------------------------------------------


//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------
var varLidah = 0;

if(varFlute == 'A' || varFlute == 'C'){varLidah = 48;}
else if(varFlute == 'B'){varLidah = 39;}
else if(varFlute == 'E'){varLidah = 36;}
else if(varFlute == 'AB' || varFlute == 'BC'){varLidah = 65;}
else if(varFlute == 'EC'){varLidah = 61;}

app.setVar('varLidah', varLidah);
//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------


//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------
var varPanjangSheet = ((varPanjang + varLebar) * 2) + varLidah;
var varLebarSheet = 0;
var varPanjangSheetBruto = varPanjangSheet + 10;
app.setVar('varPanjangSheetBruto', varPanjangSheetBruto);

if(varFlute === 'A'){
     varLebarSheet = (((varLebar / 2) + 5) * 2) + (varTinggi + 9);}
else if(varFlute === 'B'){
     varLebarSheet = (((varLebar / 2) + 2) * 2) + (varTinggi + 5);}
else if(varFlute === 'C'){
     varLebarSheet = (((varLebar / 2) + 4) * 2) + (varTinggi + 8);}
else if(varFlute === 'E'){
     varLebarSheet = (((varLebar / 2) + 1) * 2) + (varTinggi + 4);}
else if(varFlute === 'AB' || varFlute === 'BC'){
     varLebarSheet = (((varLebar / 2) + 6) * 2) + (varTinggi + 14);}
else if(varFlute === 'EC'){
     varLebarSheet = (((varLebar / 2) + 5) * 2) + (varTinggi + 12);}

app.setVar('varLebarSheet', varLebarSheet);
//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------


//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------
var varDoubleJoint = 0;
app.setVar('varDoubleJoint', 0);    //NON DOUBLE JOIN

if(varPanjangSheet >= 2800)
{
     varDoubleJoint = 1;
     app.setVar('varDoubleJoint', 1);     //DOUBLE JOIN

     if(varFlute == 'A' || varFlute == 'C'){
          varPanjangSheet = 35 + (varPanjang + 4) + (varLebar + 1);}
     else if(varFlute == 'B' || varFlute == 'E'){
          varPanjangSheet = 30 + (varPanjang + 3) + varLebar;}
     else{    //ABF/BCF/ECF
          varPanjangSheet = 40 + (varPanjang + 7) + (varLebar + 4);}
}

app.setVar('varPanjangSheet', varPanjangSheet);
app.setVar('varDoubleJoint', varDoubleJoint);
//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------


//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------
var varJ = 0;
var varP1 = 0;
var varL1 = 0;
var varP2 = 0;
var varL2 = 0;
var varT = 0;
var varF1 = 0;
var varF2 = 0;
var varP = 0;
var varL = 0;

if(varFlute === 'A' || varFlute === 'C'){
     if(varDoubleJoint === 0){
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = varLebar + 4;
        varP2 = varPanjang + 4;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = (varLebar / 2) + 4;
        varF2 = (varLebar / 2) + 4;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = (varLebar / 2) + 4;
        varF2 = (varLebar / 2) + 4;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

else if(varFlute === 'B' || varFlute === 'E'){
    if(varDoubleJoint === 0){
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = varLebar + 3;
        varP2 = varPanjang + 3;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = (varLebar / 2) + 2;
        varF2 = (varLebar / 2) + 2;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = (varLebar / 2) + 2;
        varF2 = (varLebar / 2) + 2;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

else{   //AB/BC/EF
     if(varDoubleJoint === 0){
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = varLebar + 7;
        varP2 = varPanjang + 7;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = (varLebar / 2) + 6;
        varF2 = (varLebar / 2) + 6;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = (varLebar / 2) + 6;
        varF2 = (varLebar / 2) + 6;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

app.setVar('varJ', varJ);
app.setVar('varP1', varP1);
app.setVar('varL1', varL1);
app.setVar('varP2', varP2);
app.setVar('varL2', varL2);
app.setVar('varT', varT);
app.setVar('varF1', varF1);
app.setVar('varF2', varF2);
app.setVar('varP', varP);
app.setVar('varL', varL);
//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------


//--- CARI LK & OUT --------------------------------------------------------------------------------
var varOut = 7;
var varHasilLebar = (varLebarSheet * varOut) + 20;
var varLebarKertas = 0;

var varLk1 = 0;
var varLk2 = 0;
var varLk3 = 0;
var varLk4 = 0;
var varLk5 = 0;
var varLk6 = 0;
var varLk7 = 0;

var varOut1 = 0;
var varOut2 = 0;
var varOut3 = 0;
var varOut4 = 0;
var varOut5 = 0;
var varOut6 = 0;
var varOut7 = 0;

do
{
    if(varHasilLebar <= 2500)
    {
        varLebarKertas = app.CariLebarKertas(varHasilLebar);

        if(varLk1 === 0){varLk1 = varLebarKertas; varOut1 = varOut}
        else if(varLk2 === 0){varLk2 = varLebarKertas; varOut2 = varOut}
        else if(varLk3 === 0){varLk3 = varLebarKertas; varOut3 = varOut}
        else if(varLk4 === 0){varLk4 = varLebarKertas; varOut4 = varOut}
        else if(varLk5 === 0){varLk5 = varLebarKertas; varOut5 = varOut}
        else if(varLk6 === 0){varLk6 = varLebarKertas; varOut6 = varOut}
        else if(varLk7 === 0){varLk7 = varLebarKertas; varOut7 = varOut}

        if(varLk7 > 0){break};
    }

    varOut -= 1
    varHasilLebar = (varLebarSheet * varOut) + 20
}
while (varHasilLebar >= 900 && varOut > 0);

app.setVar('varLk1', varLk1); app.setVar('varOut1', varOut1);
app.setVar('varLk2', varLk2); app.setVar('varOut2', varOut2);
app.setVar('varLk3', varLk3); app.setVar('varOut3', varOut3);
app.setVar('varLk4', varLk4); app.setVar('varOut4', varOut4);
app.setVar('varLk5', varLk5); app.setVar('varOut5', varOut5);
app.setVar('varLk6', varLk6); app.setVar('varOut6', varOut6);
app.setVar('varLk7', varLk7); app.setVar('varOut7', varOut7);
//--- CARI LK & OUT --------------------------------------------------------------------------------


//--- CARI LUAS SHEET ------------------------------------------------------------------------------
var varLuasSheet = (varPanjangSheet * varLebarSheet) / 1000000;
varLuasSheet = (Math.round(varLuasSheet * 100000) / 100000).toFixed(5);

var varLuasSheetBruto = ((varPanjangSheet + 10) * varLebarSheet) / 1000000;
varLuasSheetBruto = (Math.round(varLuasSheetBruto * 100000) / 100000).toFixed(5);

var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * (varPanjangSheet + 10) / 1000000;
varLuasSheetBrutoLk = (Math.round(varLuasSheetBrutoLk * 100000) / 100000).toFixed(5);

app.setVar('varLuasSheet', varLuasSheet);
app.setVar('varLuasSheetBruto', varLuasSheetBruto);
app.setVar('varLuasSheetBrutoLk', varLuasSheetBrutoLk);
//--- CARI LUAS SHEET ------------------------------------------------------------------------------


//--- CARI GRAMATURE --------------------------------------------------------------------------------
var varGsm1 = 0;
var varGsm2 = 0;
var varGsm3 = 0;
var varGsm4 = 0;
var varGsm5 = 0;
var varTotalGramatur = 0;

if(varFlute === 'A'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'B'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'C'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'E'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'AB'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'BC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'EC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

varTotalGramatur = (Math.round(varTotalGramatur * 100000) / 100000).toFixed(5)

app.setVar('varTotalGramatur', varTotalGramatur);
//--- CARI GRAMATURE --------------------------------------------------------------------------------


//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------
var varStitch = 0;

if(varTinggi > 0){
    varStitch = Math.round((varTinggi / 55) + 1);}
else{
    varStitch = 0;}

app.setVar('varStitch', varStitch);
//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------


//--- CARI HARGA WAX --------------------------------------------------------------------------------
var varHarga = app.CariHargaWax(views.vwCalculatorBox.selWax.value);

var varHargaWax = Math.round(varLuasSheetBrutoLk * varHarga);

app.setVar('varHargaWax', varHargaWax);
//--- CARI HARGA WAX --------------------------------------------------------------------------------


//--- CARI QTY CORR ---------------------------------------------------------------------------------
var varQty = parseInt(views.vwCalculatorBox.inQty.value);
var varPersen = parseInt(views.vwCalculatorBox.inToleransi.value) / 100;
var varQtyCorr = 0;

varQtyCorr = Math.round((varQty + (varQty * varPersen)) / varOut1);

app.setVar('varQtyCorr', varQtyCorr);
//--- CARI QTY CORR ---------------------------------------------------------------------------------


//--- CARI RM --------------------------------------------------------------------------------------
var varRM = 0;

if(varDoubleJoint === 0){
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000));}
else{
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000) * 2);}

app.setVar('varRM', varRM);
//--- CARI RM --------------------------------------------------------------------------------------


//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------
var varHrgKts1 = 0;
var varHrgKts2 = 0;
var varHrgKts3 = 0;
var varHrgKts4 = 0;
var varHrgKts5 = 0;

var varHrgCop1 = 0;
var varHrgCop2 = 0;
var varHrgCop3 = 0;
var varHrgCop4 = 0;
var varHrgCop5 = 0;
var varTotalHargaKertas = 0;


if(varFlute === 'A'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'B'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'C'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'E'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'AB'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'BC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'EC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

var varCop = Math.round(varTotalHargaKertas / varTotalGramatur);
var varCopOk = Math.round(varCop + parseInt(views.vwCalculatorBox.inOngkosKerja.value));

app.setVar('varCop', varCop);
app.setVar('varCopOk', varCopOk);
//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------


//--- CARI BERAT BOX --------------------------------------------------------------------------------
var varBeratNeto = 0;
var varBeratBrutoLk = 0;

if(varDoubleJoint == 0){
    varBeratNeto = varLuasSheet * varTotalGramatur;
    varBeratBrutoLk = varLuasSheetBrutoLk * varTotalGramatur;}
else{
    varBeratNeto = (varLuasSheet * varTotalGramatur) * 2;
    varBeratBrutoLk = (varLuasSheetBrutoLk * varTotalGramatur) * 2;}

app.setVar('varBeratNeto', (Math.round(varBeratNeto * 100000) / 100000).toFixed(5));
app.setVar('varBeratBrutoLk', (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5));
//--- CARI BERAT BOX --------------------------------------------------------------------------------


//--- CARI HARGA BOX --------------------------------------------------------------------------------
var varHargaBox = varCopOk * varBeratBrutoLk;
//app.showToast(varHargaBox);

if(views.vwCalculatorBox.chkIncludePPN.value === false){
    varHargaBox = Math.round(varHargaBox + varHargaWax);}
else{
    varHargaBox = Math.round((varHargaBox + varHargaWax) * 1.1);}
//app.showToast(varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(Math.round(varHargaBox + varHargaWax));
//app.showToast(varHargaBox);
app.setVar('varHargaBox', varHargaBox);
//--- CARI HARGA BOX --------------------------------------------------------------------------------


//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------
var varHargaInput = parseInt(views.vwCalculatorBox.inHargaBox.value);
var varHargaPerKg = Math.round(varHargaInput / varBeratBrutoLk);
var varHasilOngkosKerja = varHargaPerKg - varCop;

app.setVar('varHargaPerKg', varHargaPerKg);
app.setVar('varHasilOngkosKerja', varHasilOngkosKerja);
//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------


//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
app.ProsesHasilBoxA1();
//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
    },

    HitungBoxA0: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
app.setVar('varTipe', views.vwCalculatorBox.selTipe.value);

var varFlute = views.vwCalculatorBox.selFlute.value;
app.setVar('varFlute', varFlute);

var varPanjang = parseInt(views.vwCalculatorBox.inPanjang.value);
var varLebar = parseInt(views.vwCalculatorBox.inLebar.value);
var varTinggi = parseInt(views.vwCalculatorBox.inTinggi.value);

app.setVar('varPanjang', varPanjang);
app.setVar('varLebar', varLebar);
app.setVar('varTinggi', varTinggi);


//--- CARI KWALITAS ---------------------------------------------------------------------------------
var varKw1 = views.vwCalculatorBox.selKw1.value;
var varKw2 = views.vwCalculatorBox.selKw2.value;
var varKw3 = views.vwCalculatorBox.selKw3.value;
var varKw4 = views.vwCalculatorBox.selKw4.value;
var varKw5 = views.vwCalculatorBox.selKw5.value;

app.setVar('varKw1', varKw1);
app.setVar('varKw2', varKw2);
app.setVar('varKw3', varKw3);
app.setVar('varKw4', varKw4);
app.setVar('varKw5', varKw5);

var varKwAll = '';

if(varKw1 != null && varKw1 != '-'){varKwAll = varKw1;}
if(varKw2 != null && varKw2 != '-'){varKwAll += ' / ' + varKw2;}
if(varKw3 != null && varKw3 != '-'){varKwAll += ' / ' + varKw3;}
if(varKw4 != null && varKw4 != '-'){varKwAll += ' / ' + varKw4;}
if(varKw5 != null && varKw5 != '-'){varKwAll += ' / ' + varKw5;}

app.setVar('varKwAll', varKwAll);
//--- CARI KWALITAS --------------------------------------------------------------------------------


//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------
var varLidah = 0;

if(varFlute == 'A' || varFlute == 'C'){varLidah = 48;}
else if(varFlute == 'B'){varLidah = 39;}
else if(varFlute == 'E'){varLidah = 36;}
else if(varFlute == 'AB' || varFlute == 'BC'){varLidah = 65;}
else if(varFlute == 'EC'){varLidah = 61;}

app.setVar('varLidah', varLidah);
//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------


//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------
var varPanjangSheet = ((varPanjang + varLebar) * 2) + varLidah;
var varLebarSheet = 0;
var varPanjangSheetBruto = varPanjangSheet + 10;
app.setVar('varPanjangSheetBruto', varPanjangSheetBruto);

if(varFlute === 'A'){
     varLebarSheet = (((varLebar / 2) + 5) * 2) + (varTinggi + 9);}
else if(varFlute === 'B'){
     varLebarSheet = (((varLebar / 2) + 2) * 2) + (varTinggi + 5);}
else if(varFlute === 'C'){
     varLebarSheet = (((varLebar / 2) + 4) * 2) + (varTinggi + 8);}
else if(varFlute === 'E'){
     varLebarSheet = (((varLebar / 2) + 1) * 2) + (varTinggi + 4);}
else if(varFlute === 'AB' || varFlute === 'BC'){
     varLebarSheet = (((varLebar / 2) + 6) * 2) + (varTinggi + 14);}
else if(varFlute === 'EC'){
     varLebarSheet = (((varLebar / 2) + 5) * 2) + (varTinggi + 12);}

app.setVar('varLebarSheet', varLebarSheet);
//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------


//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------
var varDoubleJoint = 0;
app.setVar('varDoubleJoint', 0);    //NON DOUBLE JOIN

if(varPanjangSheet >= 2800)
{
     varDoubleJoint = 1;
     app.setVar('varDoubleJoint', 1);     //DOUBLE JOIN

     if(varFlute == 'B' || varFlute == 'E'){
          varPanjangSheet = 30 + (varPanjang + 3) + varLebar;}
     else if(varFlute == 'A' || varFlute == 'C'){
          varPanjangSheet = 35 + (varPanjang + 4) + (varLebar + 1);     }
     else{    //ABF/BCF/ECF
         varPanjangSheet = 40 + (varPanjang + 7) + (varLebar + 4);}
}

app.setVar('varPanjangSheet', varPanjangSheet);
app.setVar('varDoubleJoint', varDoubleJoint);
//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------


//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------
var varJ = 0;
var varP1 = 0;
var varL1 = 0;
var varP2 = 0;
var varL2 = 0;
var varT = 0;
var varF1 = 0;
var varF2 = 0;
var varP = 0;
var varL = 0;

if(varFlute === 'A' || varFlute === 'C'){
     if(varDoubleJoint === 0){
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = varLebar + 4;
        varP2 = varPanjang + 4;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = (varLebar / 2) + 4;
        varF2 = 0;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = (varLebar / 2) + 4;
        varF2 = 0;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

else if(varFlute === 'B' || varFlute === 'E'){
    if(varDoubleJoint === 0){
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = varLebar + 3;
        varP2 = varPanjang + 3;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = (varLebar / 2) + 2;
        varF2 = 0;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = (varLebar / 2) + 2;
        varF2 = 0;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

else{   //AB/BC/EF
     if(varDoubleJoint === 0){
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = varLebar + 7;
        varP2 = varPanjang + 7;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = (varLebar / 2) + 6;
        varF2 = 0;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = (varLebar / 2) + 6;
        varF2 = 0;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

app.setVar('varJ', varJ);
app.setVar('varP1', varP1);
app.setVar('varL1', varL1);
app.setVar('varP2', varP2);
app.setVar('varL2', varL2);
app.setVar('varT', varT);
app.setVar('varF1', varF1);
app.setVar('varF2', varF2);
app.setVar('varP', varP);
app.setVar('varL', varL);
//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------


//--- CARI LK & OUT --------------------------------------------------------------------------------
var varOut = 7;
var varHasilLebar = (varLebarSheet * varOut) + 20;
var varLebarKertas = 0;

var varLk1 = 0;
var varLk2 = 0;
var varLk3 = 0;
var varLk4 = 0;
var varLk5 = 0;
var varLk6 = 0;
var varLk7 = 0;

var varOut1 = 0;
var varOut2 = 0;
var varOut3 = 0;
var varOut4 = 0;
var varOut5 = 0;
var varOut6 = 0;
var varOut7 = 0;

do
{
    if(varHasilLebar <= 2500)
    {
        varLebarKertas = app.CariLebarKertas(varHasilLebar);

        if(varLk1 === 0){varLk1 = varLebarKertas; varOut1 = varOut}
        else if(varLk2 === 0){varLk2 = varLebarKertas; varOut2 = varOut}
        else if(varLk3 === 0){varLk3 = varLebarKertas; varOut3 = varOut}
        else if(varLk4 === 0){varLk4 = varLebarKertas; varOut4 = varOut}
        else if(varLk5 === 0){varLk5 = varLebarKertas; varOut5 = varOut}
        else if(varLk6 === 0){varLk6 = varLebarKertas; varOut6 = varOut}
        else if(varLk7 === 0){varLk7 = varLebarKertas; varOut7 = varOut}

        if(varLk7 > 0){break};
    }

    varOut -= 1
    varHasilLebar = (varLebarSheet * varOut) + 20
}
while (varHasilLebar >= 900 && varOut > 0);

app.setVar('varLk1', varLk1); app.setVar('varOut1', varOut1);
app.setVar('varLk2', varLk2); app.setVar('varOut2', varOut2);
app.setVar('varLk3', varLk3); app.setVar('varOut3', varOut3);
app.setVar('varLk4', varLk4); app.setVar('varOut4', varOut4);
app.setVar('varLk5', varLk5); app.setVar('varOut5', varOut5);
app.setVar('varLk6', varLk6); app.setVar('varOut6', varOut6);
app.setVar('varLk7', varLk7); app.setVar('varOut7', varOut7);
//--- CARI LK & OUT --------------------------------------------------------------------------------


//--- CARI LUAS SHEET ------------------------------------------------------------------------------
var varLuasSheet = (varPanjangSheet * varLebarSheet) / 1000000;
varLuasSheet = (Math.round(varLuasSheet * 100000) / 100000).toFixed(5);

var varLuasSheetBruto = ((varPanjangSheet + 10) * varLebarSheet) / 1000000;
varLuasSheetBruto = (Math.round(varLuasSheetBruto * 100000) / 100000).toFixed(5);

var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * (varPanjangSheet + 10) / 1000000;
varLuasSheetBrutoLk = (Math.round(varLuasSheetBrutoLk * 100000) / 100000).toFixed(5);

app.setVar('varLuasSheet', varLuasSheet);
app.setVar('varLuasSheetBruto', varLuasSheetBruto);
app.setVar('varLuasSheetBrutoLk', varLuasSheetBrutoLk);
//--- CARI LUAS SHEET ------------------------------------------------------------------------------


//--- CARI GRAMATURE --------------------------------------------------------------------------------
var varGsm1 = 0;
var varGsm2 = 0;
var varGsm3 = 0;
var varGsm4 = 0;
var varGsm5 = 0;
var varTotalGramatur = 0;

if(varFlute === 'A'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'B'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'C'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'E'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'AB'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'BC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'EC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

varTotalGramatur = (Math.round(varTotalGramatur * 100000) / 100000).toFixed(5)

app.setVar('varTotalGramatur', varTotalGramatur);
//--- CARI GRAMATURE --------------------------------------------------------------------------------


//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------
var varStitch = 0;

if(varTinggi > 0){
    varStitch = Math.round((varTinggi / 55) + 1);}
else{
    varStitch = 0;}

app.setVar('varStitch', varStitch);
//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------


//--- CARI HARGA WAX --------------------------------------------------------------------------------
var varHarga = app.CariHargaWax(views.vwCalculatorBox.selWax.value);

var varHargaWax = Math.round(varLuasSheetBrutoLk * varHarga);

app.setVar('varHargaWax', varHargaWax);
//--- CARI HARGA WAX --------------------------------------------------------------------------------


//--- CARI QTY CORR ---------------------------------------------------------------------------------
var varQty = parseInt(views.vwCalculatorBox.inQty.value);
var varPersen = parseInt(views.vwCalculatorBox.inToleransi.value) / 100;
var varQtyCorr = 0;

varQtyCorr = Math.round((varQty + (varQty * varPersen)) / varOut1);

app.setVar('varQtyCorr', varQtyCorr);
//--- CARI QTY CORR ---------------------------------------------------------------------------------


//--- CARI RM --------------------------------------------------------------------------------------
var varRM = 0;

if(varDoubleJoint === 0){
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000));}
else{
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000) * 2);}

app.setVar('varRM', varRM);
//--- CARI RM --------------------------------------------------------------------------------------


//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------
var varHrgKts1 = 0;
var varHrgKts2 = 0;
var varHrgKts3 = 0;
var varHrgKts4 = 0;
var varHrgKts5 = 0;

var varHrgCop1 = 0;
var varHrgCop2 = 0;
var varHrgCop3 = 0;
var varHrgCop4 = 0;
var varHrgCop5 = 0;
var varTotalHargaKertas = 0;


if(varFlute === 'A'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'B'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'C'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'E'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'AB'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'BC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'EC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

var varCop = Math.round(varTotalHargaKertas / varTotalGramatur);
var varCopOk = Math.round(varCop + parseInt(views.vwCalculatorBox.inOngkosKerja.value));

app.setVar('varCop', varCop);
app.setVar('varCopOk', varCopOk);
//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------


//--- CARI BERAT BOX --------------------------------------------------------------------------------
var varBeratNeto = 0;
var varBeratBrutoLk = 0;

if(varDoubleJoint == 0){
    varBeratNeto = varLuasSheet * varTotalGramatur;
    varBeratBrutoLk = varLuasSheetBrutoLk * varTotalGramatur;}
else{
    varBeratNeto = (varLuasSheet * varTotalGramatur) * 2;
    varBeratBrutoLk = (varLuasSheetBrutoLk * varTotalGramatur) * 2;}

app.setVar('varBeratNeto', (Math.round(varBeratNeto * 100000) / 100000).toFixed(5));
app.setVar('varBeratBrutoLk', (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5));
//--- CARI BERAT BOX --------------------------------------------------------------------------------


//--- CARI HARGA BOX --------------------------------------------------------------------------------
var varHargaBox = varCopOk * varBeratBrutoLk;
//app.showToast(varHargaBox);

if(views.vwCalculatorBox.chkIncludePPN.value === false){
    varHargaBox = Math.round(varHargaBox + varHargaWax);}
else{
    varHargaBox = Math.round((varHargaBox + varHargaWax) * 1.1);}
//app.showToast(varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(Math.round(varHargaBox + varHargaWax));
//app.showToast(varHargaBox);
app.setVar('varHargaBox', varHargaBox);
//--- CARI HARGA BOX --------------------------------------------------------------------------------


//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------
var varHargaInput = parseInt(views.vwCalculatorBox.inHargaBox.value);
var varHargaPerKg = Math.round(varHargaInput / varBeratBrutoLk);
var varHasilOngkosKerja = varHargaPerKg - varCop;

app.setVar('varHargaPerKg', varHargaPerKg);
app.setVar('varHasilOngkosKerja', varHasilOngkosKerja);
//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------


//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
app.ProsesHasilBoxA0();
//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------

    },

    CariLebarKertas: function (faLebarKertas) {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varLbrKtsTmp = 900;
var varLbrKts = 0;

if(faLebarKertas <= 900){varLbrKts = 0;}
else if(faLebarKertas <= 950){varLbrKts = 95;}
else if(faLebarKertas <= 1000){varLbrKts = 100;}
else if(faLebarKertas <= 1050){varLbrKts = 105;}
else if(faLebarKertas <= 1100){varLbrKts = 110;}
else if(faLebarKertas <= 1150){varLbrKts = 115;}
else if(faLebarKertas <= 1200){varLbrKts = 120;}
else if(faLebarKertas <= 1250){varLbrKts = 125;}
else if(faLebarKertas <= 1300){varLbrKts = 130;}
else if(faLebarKertas <= 1350){varLbrKts = 135;}
else if(faLebarKertas <= 1400){varLbrKts = 140;}
else if(faLebarKertas <= 1450){varLbrKts = 145;}
else if(faLebarKertas <= 1500){varLbrKts = 150;}
else if(faLebarKertas <= 1550){varLbrKts = 155;}
else if(faLebarKertas <= 1600){varLbrKts = 160;}
else if(faLebarKertas <= 1650){varLbrKts = 165;}
else if(faLebarKertas <= 1700){varLbrKts = 170;}
else if(faLebarKertas <= 1750){varLbrKts = 175;}
else if(faLebarKertas <= 1800){varLbrKts = 180;}
else if(faLebarKertas <= 1850){varLbrKts = 185;}
else if(faLebarKertas <= 1900){varLbrKts = 190;}
else if(faLebarKertas <= 1950){varLbrKts = 195;}
else if(faLebarKertas <= 2000){varLbrKts = 200;}
else if(faLebarKertas <= 2050){varLbrKts = 205;}
else if(faLebarKertas <= 2100){varLbrKts = 210;}
else if(faLebarKertas <= 2150){varLbrKts = 215;}
else if(faLebarKertas <= 2200){varLbrKts = 220;}
else if(faLebarKertas <= 2250){varLbrKts = 225;}
else if(faLebarKertas <= 2300){varLbrKts = 230;}
else if(faLebarKertas <= 2350){varLbrKts = 235;}
else if(faLebarKertas <= 2400){varLbrKts = 240;}
else if(faLebarKertas <= 2450){varLbrKts = 245;}
else if(faLebarKertas <= 2500){varLbrKts = 250;}

/*
var varLbrKtsTmp = 900;
var varLbrKts = 0;

do
{
    if(faLebarKertas <= varLbrKtsTmp)
    {
        if(faLebarKertas <= 900)
        {
            varLbrKts = 0;
        }
        else
        {
            varLbrKts = varLbrKtsTmp / 10;
        }

        break;
    }
    else
    {
        varLbrKtsTmp += 50;
    }
}
while (faLebarKertas => 900 && faLebarKertas <= 2500);
*/

return varLbrKts;
    },

    ProsesHasilBoxA1: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varResult;

varResult = 'BOX';
varResult += '\n============================';
varResult += '\nTipe = ' + app.store.varTipe;
varResult += '\nFluting = ' + app.store.varFlute;
varResult += '\nUkuran = ' + app.store.varPanjang + ' mm  X  ' + app.store.varLebar + ' mm  X  ' + app.store.varTinggi + ' mm';
varResult += '\nKwalitas = ' + app.store.varKwAll;

varResult += '\n============================';
varResult += '\nUkuran sheet :'
varResult += '\nNeto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheet + ' mm  =  ' + app.store.varLuasSheet + ' m2';
varResult += '\nBruto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheetBruto + ' mm  =  ' + app.store.varLuasSheetBruto + ' m2';

varResult += '\n--------------------------------';
varResult += '\nGramatur = ' + app.store.varTotalGramatur + ' grm/m2';

if(app.store.varDoubleJoint === 0){
     varResult += '\nDouble Join = Tidak';}
else{
     varResult += '\nDouble Join = Ya';}

varResult += '\n--------------------------------';
varResult += '\nLuas sheet :';
varResult += '\nLuas Neto = ' + app.store.varLuasSheet + ' m2';
varResult += '\nLuas Bruto = ' + app.store.varLuasSheetBrutoLk + ' m2';

varResult += '\n--------------------------------';
varResult += '\nBerat Box :';
varResult += '\nBerat Neto = ' + app.store.varBeratNeto + ' kg';
varResult += '\nBerat Bruto = ' + app.store.varBeratBrutoLk + ' kg';

varResult += '\n--------------------------------';
varResult += '\nLebar Kertas & Out :';
if(app.store.varLk1 > 0) {varResult += '\nLebar Kertas 1 = ' + app.store.varLk1 + ' cm, Out = ' + app.store.varOut1}
if(app.store.varLk2 > 0) {varResult += '\nLebar Kertas 2 = ' + app.store.varLk2 + ' cm, Out = ' + app.store.varOut2}
if(app.store.varLk3 > 0) {varResult += '\nLebar Kertas 3 = ' + app.store.varLk3 + ' cm, Out = ' + app.store.varOut3}
if(app.store.varLk4 > 0) {varResult += '\nLebar Kertas 4 = ' + app.store.varLk4 + ' cm, Out = ' + app.store.varOut4}
if(app.store.varLk5 > 0) {varResult += '\nLebar Kertas 5 = ' + app.store.varLk5 + ' cm, Out = ' + app.store.varOut5}
if(app.store.varLk6 > 0) {varResult += '\nLebar Kertas 6 = ' + app.store.varLk6 + ' cm, Out = ' + app.store.varOut6}
if(app.store.varLk7 > 0) {varResult += '\nLebar Kertas 7 = ' + app.store.varLk7 + ' cm, Out = ' + app.store.varOut7}

varResult += '\n--------------------------------';
varResult += '\nStitch = ' + app.store.varStitch;
varResult += '\nHarga Wax = Rp. ' + app.store.varHargaWax + ',-';
varResult += '\nQty Corr = ' + app.store.varQtyCorr + ' Cop';
varResult += '\nRM = ' + app.store.varRM + ' m';

varResult += '\n--------------------------------';
varResult += '\nCOP = Rp. ' + app.store.varCop + ',-';
varResult += '\nCOP OK = Rp. ' + app.store.varCopOk + ',-';
varResult += '\nHarga Box = Rp. ' + app.store.varHargaBox + ',-';

varResult += '\n--------------------------------';
varResult += '\nHarga Per Kg = Rp. ' + app.store.varHargaPerKg + ',-';
varResult += '\nHasil Ongkos Kerja = Rp. ' + app.store.varHasilOngkosKerja + ',-';
varResult += '\n';


app.setVar('varResult', varResult);
    },

    CariHargaKertas: function (faKode) {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varHarga = 0;
/*
if(faKode === 'B110'){varHarga = 9350;}
else if(faKode === 'B125'){varHarga = 9350;}
else if(faKode === 'B135'){varHarga = 9350;}
else if(faKode === 'B150'){varHarga = 9350;}
else if(faKode === 'B200'){varHarga = 9350;}
else if(faKode === 'B275'){varHarga = 9350;}
else if(faKode === 'K110'){varHarga = 9680;}
else if(faKode === 'K125'){varHarga = 9680;}
else if(faKode === 'K135'){varHarga = 9680;}
else if(faKode === 'K150'){varHarga = 9680;}
else if(faKode === 'K200'){varHarga = 9680;}
else if(faKode === 'K275'){varHarga = 9680;}
else if(faKode === 'K300'){varHarga = 9680;}
else if(faKode === 'K440'){varHarga = 20350;}
else if(faKode === 'M090'){varHarga = 9130;}
else if(faKode === 'M110'){varHarga = 9130;}
else if(faKode === 'M112'){varHarga = 9130;}
else if(faKode === 'M125'){varHarga = 9130;}
else if(faKode === 'M135'){varHarga = 9130;}
else if(faKode === 'M150'){varHarga = 9130;}
else if(faKode === 'M180'){varHarga = 9130;}
else if(faKode === 'M200'){varHarga = 9130;}
else if(faKode === 'W125'){varHarga = 11000;}
else if(faKode === 'W140'){varHarga = 11000;}
else if(faKode === 'W150'){varHarga = 11000;}
else if(faKode === 'W200'){varHarga = 11000;}//*/

if(faKode === 'B110'){varHarga = 7215;}
else if(faKode === 'B125'){varHarga = 6993;}
else if(faKode === 'B135'){varHarga = 6993;}
else if(faKode === 'B150'){varHarga = 6993;}
else if(faKode === 'B200'){varHarga = 6993;}
else if(faKode === 'B275'){varHarga = 6993;}
else if(faKode === 'K110'){varHarga = 12210;}
else if(faKode === 'K125'){varHarga = 12210;}
else if(faKode === 'K135'){varHarga = 12210;}
else if(faKode === 'K150'){varHarga = 12210;}
else if(faKode === 'K186'){varHarga = 14430;}
else if(faKode === 'K200'){varHarga = 12210;}
else if(faKode === 'K275'){varHarga = 12210;}
else if(faKode === 'K300'){varHarga = 12210;}
else if(faKode === 'K400'){varHarga = 8880;}
else if(faKode === 'K440'){varHarga = 20535;}
else if(faKode === 'M090'){varHarga = 7215;}
else if(faKode === 'M100'){varHarga = 7215;}
else if(faKode === 'M110'){varHarga = 6771;}
else if(faKode === 'M112'){varHarga = 6993;}
else if(faKode === 'M125'){varHarga = 6660;}
else if(faKode === 'M135'){varHarga = 6660;}
else if(faKode === 'M150'){varHarga = 6660;}
else if(faKode === 'M180'){varHarga = 6660;}
else if(faKode === 'M200'){varHarga = 6660;}
else if(faKode === 'W125'){varHarga = 11100;}
else if(faKode === 'W140'){varHarga = 11100;}
else if(faKode === 'W150'){varHarga = 11100;}
else if(faKode === 'W170'){varHarga = 18204;}
else if(faKode === 'W200'){varHarga = 11100;}
else if(faKode === 'W250'){varHarga = 11100;}

return varHarga;
    },

    CariHargaWax: function (faKode) {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varHarga = 0;
/*
if(app.upperCase(faKode) === 'IN'){varHarga = 450;}
else if(app.upperCase(faKode) === 'OUT'){varHarga = 450;}
else if(app.upperCase(faKode) === 'IN-OUT'){varHarga = 900;}
else if(app.upperCase(faKode) === 'NONE' || app.upperCase(faKode) === 'NON'){varHarga = 0;}
else if(app.upperCase(faKode) === null){varHarga = 0;}
else{varHarga = 0;}*/

if(faKode === 'IN'){varHarga = 550;}
else if(faKode === 'IN-OUT'){varHarga = 1100;}
else if(faKode === 'NON'){varHarga = 0;}
else if(faKode === 'OUT'){varHarga = 550;}

return varHarga;
    },

    ProsesHasilBoxA0: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varResult;

varResult = 'BOX';
varResult += '\n============================';
varResult += '\nTipe = ' + app.store.varTipe;
varResult += '\nFluting = ' + app.store.varFlute;
varResult += '\nUkuran = ' + app.store.varPanjang + ' mm  X  ' + app.store.varLebar + ' mm  X  ' + app.store.varTinggi + ' mm';
varResult += '\nKwalitas = ' + app.store.varKwAll;

varResult += '\n============================';
varResult += '\nUkuran sheet :'
varResult += '\nNeto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheet + ' mm  =  ' + app.store.varLuasSheet + ' m2';
varResult += '\nBruto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheetBruto + ' mm  =  ' + app.store.varLuasSheetBruto + ' m2';

varResult += '\n--------------------------------';
varResult += '\nGramatur = ' + app.store.varTotalGramatur + ' grm/m2';

if(app.store.varDoubleJoint === 0){
     varResult += '\nDouble Join = Tidak';}
else{
     varResult += '\nDouble Join = Ya';}

varResult += '\n--------------------------------';
varResult += '\nLuas sheet :';
varResult += '\nLuas Neto = ' + app.store.varLuasSheet + ' m2';
varResult += '\nLuas Bruto = ' + app.store.varLuasSheetBrutoLk + ' m2';

varResult += '\n--------------------------------';
varResult += '\nBerat Box :';
varResult += '\nBerat Neto = ' + app.store.varBeratNeto + ' kg';
varResult += '\nBerat Bruto = ' + app.store.varBeratBrutoLk + ' kg';

varResult += '\n--------------------------------';
varResult += '\nLebar Kertas & Out :';
if(app.store.varLk1 > 0) {varResult += '\nLebar Kertas 1 = ' + app.store.varLk1 + ' cm, Out = ' + app.store.varOut1}
if(app.store.varLk2 > 0) {varResult += '\nLebar Kertas 2 = ' + app.store.varLk2 + ' cm, Out = ' + app.store.varOut2}
if(app.store.varLk3 > 0) {varResult += '\nLebar Kertas 3 = ' + app.store.varLk3 + ' cm, Out = ' + app.store.varOut3}
if(app.store.varLk4 > 0) {varResult += '\nLebar Kertas 4 = ' + app.store.varLk4 + ' cm, Out = ' + app.store.varOut4}
if(app.store.varLk5 > 0) {varResult += '\nLebar Kertas 5 = ' + app.store.varLk5 + ' cm, Out = ' + app.store.varOut5}
if(app.store.varLk6 > 0) {varResult += '\nLebar Kertas 6 = ' + app.store.varLk6 + ' cm, Out = ' + app.store.varOut6}
if(app.store.varLk7 > 0) {varResult += '\nLebar Kertas 7 = ' + app.store.varLk7 + ' cm, Out = ' + app.store.varOut7}

varResult += '\n--------------------------------';
varResult += '\nStitch = ' + app.store.varStitch;
varResult += '\nHarga Wax = Rp. ' + app.store.varHargaWax + ',-';
varResult += '\nQty Corr = ' + app.store.varQtyCorr + ' Cop';
varResult += '\nRM = ' + app.store.varRM + ' m';

varResult += '\n--------------------------------';
varResult += '\nCOP = Rp. ' + app.store.varCop + ',-';
varResult += '\nCOP OK = Rp. ' + app.store.varCopOk + ',-';
varResult += '\nHarga Box = Rp. ' + app.store.varHargaBox + ',-';

varResult += '\n--------------------------------';
varResult += '\nHarga Per Kg = Rp. ' + app.store.varHargaPerKg + ',-';
varResult += '\nHasil Ongkos Kerja = Rp. ' + app.store.varHasilOngkosKerja + ',-';
varResult += '\n';


app.setVar('varResult', varResult);
    },

    HitungBoxA2: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
app.setVar('varTipe', views.vwCalculatorBox.selTipe.value);

var varFlute = views.vwCalculatorBox.selFlute.value;
app.setVar('varFlute', varFlute);

var varPanjang = parseInt(views.vwCalculatorBox.inPanjang.value);
var varLebar = parseInt(views.vwCalculatorBox.inLebar.value);
var varTinggi = parseInt(views.vwCalculatorBox.inTinggi.value);

app.setVar('varPanjang', varPanjang);
app.setVar('varLebar', varLebar);
app.setVar('varTinggi', varTinggi);


//--- CARI KWALITAS ---------------------------------------------------------------------------------
var varKw1 = views.vwCalculatorBox.selKw1.value;
var varKw2 = views.vwCalculatorBox.selKw2.value;
var varKw3 = views.vwCalculatorBox.selKw3.value;
var varKw4 = views.vwCalculatorBox.selKw4.value;
var varKw5 = views.vwCalculatorBox.selKw5.value;

app.setVar('varKw1', varKw1);
app.setVar('varKw2', varKw2);
app.setVar('varKw3', varKw3);
app.setVar('varKw4', varKw4);
app.setVar('varKw5', varKw5);

var varKwAll = '';

if(varKw1 != null && varKw1 != '-'){varKwAll = varKw1;}
if(varKw2 != null && varKw2 != '-'){varKwAll += ' / ' + varKw2;}
if(varKw3 != null && varKw3 != '-'){varKwAll += ' / ' + varKw3;}
if(varKw4 != null && varKw4 != '-'){varKwAll += ' / ' + varKw4;}
if(varKw5 != null && varKw5 != '-'){varKwAll += ' / ' + varKw5;}

app.setVar('varKwAll', varKwAll);
//--- CARI KWALITAS --------------------------------------------------------------------------------


//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------
var varLidah = 0;

if(varFlute === 'A' || varFlute === 'C'){varLidah = 48;}
else if(varFlute === 'B'){varLidah = 39;}
else if(varFlute === 'E'){varLidah = 36;}
else if(varFlute === 'AB' || varFlute === 'BC'){varLidah = 65;}
else if(varFlute === 'EC'){varLidah = 61;}

app.setVar('varLidah', varLidah);
//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------


//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------
var varPanjangSheet = ((varPanjang + varLebar) * 2) + varLidah;
var varLebarSheet = 0;
var varPanjangSheetBruto = varPanjangSheet + 10;
app.setVar('varPanjangSheetBruto', varPanjangSheetBruto);

if(varFlute === 'A'){
     varLebarSheet = (varLebar * 2) + (varTinggi + 9);}
else if(varFlute === 'B'){
     varLebarSheet = (varLebar * 2) + (varTinggi + 5);}
else if(varFlute === 'C'){
     varLebarSheet = (varLebar * 2) + (varTinggi + 8);}
else if(varFlute === 'E'){
     varLebarSheet = (varLebar * 2) + (varTinggi + 4);}
else if(varFlute === 'AB' || varFlute === 'BC'){
     varLebarSheet = (varLebar * 2) + (varTinggi + 14);}
else if(varFlute === 'EC'){
     varLebarSheet = (varLebar * 2) + (varTinggi + 12);}

app.setVar('varLebarSheet', varLebarSheet);
//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------


//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------
var varDoubleJoint = 0;
app.setVar('varDoubleJoint', 0);    //NON DOUBLE JOIN

if(varPanjangSheet >= 2800)
{
     varDoubleJoint = 1;
     app.setVar('varDoubleJoint', 1);     //DOUBLE JOIN

     if(varFlute === 'A' || varFlute === 'C'){
          varPanjangSheet = 35 + (varPanjang + 4) + (varLebar + 1);}
     else if(varFlute === 'B' || varFlute === 'E'){
          varPanjangSheet = 30 + (varPanjang + 3) + varLebar;}
     else{    //ABF/BCF/ECF
          varPanjangSheet = 40 + (varPanjang + 7) + (varLebar + 4);}
}

app.setVar('varPanjangSheet', varPanjangSheet);
app.setVar('varDoubleJoint', varDoubleJoint);
//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------


//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------
var varJ = 0;
var varP1 = 0;
var varL1 = 0;
var varP2 = 0;
var varL2 = 0;
var varT = 0;
var varF1 = 0;
var varF2 = 0;
var varP = 0;
var varL = 0;

if(varFlute === 'A' || varFlute === 'C'){
     if(varDoubleJoint === 0){
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = varLebar + 4;
        varP2 = varPanjang + 4;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

else if(varFlute === 'B' || varFlute === 'E'){
    if(varDoubleJoint === 0){
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = varLebar + 3;
        varP2 = varPanjang + 3;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

else{   //AB/BC/EF
     if(varDoubleJoint === 0){
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = varLebar + 7;
        varP2 = varPanjang + 7;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}}

app.setVar('varJ', varJ);
app.setVar('varP1', varP1);
app.setVar('varL1', varL1);
app.setVar('varP2', varP2);
app.setVar('varL2', varL2);
app.setVar('varT', varT);
app.setVar('varF1', varF1);
app.setVar('varF2', varF2);
app.setVar('varP', varP);
app.setVar('varL', varL);
//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------


//--- CARI LK & OUT --------------------------------------------------------------------------------
var varOut = 7;
var varHasilLebar = (varLebarSheet * varOut) + 20;
var varLebarKertas = 0;

var varLk1 = 0;
var varLk2 = 0;
var varLk3 = 0;
var varLk4 = 0;
var varLk5 = 0;
var varLk6 = 0;
var varLk7 = 0;

var varOut1 = 0;
var varOut2 = 0;
var varOut3 = 0;
var varOut4 = 0;
var varOut5 = 0;
var varOut6 = 0;
var varOut7 = 0;

do
{
    if(varHasilLebar <= 2500)
    {
        varLebarKertas = app.CariLebarKertas(varHasilLebar);

        if(varLk1 === 0){varLk1 = varLebarKertas; varOut1 = varOut}
        else if(varLk2 === 0){varLk2 = varLebarKertas; varOut2 = varOut}
        else if(varLk3 === 0){varLk3 = varLebarKertas; varOut3 = varOut}
        else if(varLk4 === 0){varLk4 = varLebarKertas; varOut4 = varOut}
        else if(varLk5 === 0){varLk5 = varLebarKertas; varOut5 = varOut}
        else if(varLk6 === 0){varLk6 = varLebarKertas; varOut6 = varOut}
        else if(varLk7 === 0){varLk7 = varLebarKertas; varOut7 = varOut}

        if(varLk7 > 0){break};
    }

    varOut -= 1
    varHasilLebar = (varLebarSheet * varOut) + 20
}
while (varHasilLebar >= 900 && varOut > 0);

app.setVar('varLk1', varLk1); app.setVar('varOut1', varOut1);
app.setVar('varLk2', varLk2); app.setVar('varOut2', varOut2);
app.setVar('varLk3', varLk3); app.setVar('varOut3', varOut3);
app.setVar('varLk4', varLk4); app.setVar('varOut4', varOut4);
app.setVar('varLk5', varLk5); app.setVar('varOut5', varOut5);
app.setVar('varLk6', varLk6); app.setVar('varOut6', varOut6);
app.setVar('varLk7', varLk7); app.setVar('varOut7', varOut7);
//--- CARI LK & OUT --------------------------------------------------------------------------------


//--- CARI LUAS SHEET ------------------------------------------------------------------------------
var varLuasSheet = (varPanjangSheet * varLebarSheet) / 1000000;
varLuasSheet = (Math.round(varLuasSheet * 100000) / 100000).toFixed(5);

var varLuasSheetBruto = ((varPanjangSheet + 10) * varLebarSheet) / 1000000;
varLuasSheetBruto = (Math.round(varLuasSheetBruto * 100000) / 100000).toFixed(5);

var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * (varPanjangSheet + 10) / 1000000;
varLuasSheetBrutoLk = (Math.round(varLuasSheetBrutoLk * 100000) / 100000).toFixed(5);

app.setVar('varLuasSheet', varLuasSheet);
app.setVar('varLuasSheetBruto', varLuasSheetBruto);
app.setVar('varLuasSheetBrutoLk', varLuasSheetBrutoLk);
//--- CARI LUAS SHEET ------------------------------------------------------------------------------


//--- CARI GRAMATURE --------------------------------------------------------------------------------
var varGsm1 = 0;
var varGsm2 = 0;
var varGsm3 = 0;
var varGsm4 = 0;
var varGsm5 = 0;
var varTotalGramatur = 0;

if(varFlute === 'A'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'B'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'C'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'E'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'AB'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'BC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'EC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

varTotalGramatur = (Math.round(varTotalGramatur * 100000) / 100000).toFixed(5)

app.setVar('varTotalGramatur', varTotalGramatur);
//--- CARI GRAMATURE --------------------------------------------------------------------------------


//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------
var varStitch = 0;

if(varTinggi > 0){
    varStitch = Math.round((varTinggi / 55) + 1);}
else{
    varStitch = 0;}

app.setVar('varStitch', varStitch);
//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------


//--- CARI HARGA WAX --------------------------------------------------------------------------------
var varHarga = app.CariHargaWax(views.vwCalculatorBox.selWax.value);

var varHargaWax = Math.round(varLuasSheetBrutoLk * varHarga);

app.setVar('varHargaWax', varHargaWax);
//--- CARI HARGA WAX --------------------------------------------------------------------------------


//--- CARI QTY CORR ---------------------------------------------------------------------------------
var varQty = parseInt(views.vwCalculatorBox.inQty.value);
var varPersen = parseInt(views.vwCalculatorBox.inToleransi.value) / 100;
var varQtyCorr = 0;

varQtyCorr = Math.round((varQty + (varQty * varPersen)) / varOut1);

app.setVar('varQtyCorr', varQtyCorr);
//--- CARI QTY CORR ---------------------------------------------------------------------------------


//--- CARI RM --------------------------------------------------------------------------------------
var varRM = 0;

if(varDoubleJoint === 0){
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000));}
else{
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000) * 2);}

app.setVar('varRM', varRM);
//--- CARI RM --------------------------------------------------------------------------------------


//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------
var varHrgKts1 = 0;
var varHrgKts2 = 0;
var varHrgKts3 = 0;
var varHrgKts4 = 0;
var varHrgKts5 = 0;

var varHrgCop1 = 0;
var varHrgCop2 = 0;
var varHrgCop3 = 0;
var varHrgCop4 = 0;
var varHrgCop5 = 0;
var varTotalHargaKertas = 0;


if(varFlute === 'A'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'B'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'C'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'E'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'AB'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'BC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'EC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

var varCop = Math.round(varTotalHargaKertas / varTotalGramatur);
var varCopOk = Math.round(varCop + parseInt(views.vwCalculatorBox.inOngkosKerja.value));

app.setVar('varCop', varCop);
app.setVar('varCopOk', varCopOk);
//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------


//--- CARI BERAT BOX --------------------------------------------------------------------------------
var varBeratNeto = 0;
var varBeratBrutoLk = 0;

if(varDoubleJoint == 0){
    varBeratNeto = varLuasSheet * varTotalGramatur;
    varBeratBrutoLk = varLuasSheetBrutoLk * varTotalGramatur;}
else{
    varBeratNeto = (varLuasSheet * varTotalGramatur) * 2;
    varBeratBrutoLk = (varLuasSheetBrutoLk * varTotalGramatur) * 2;}

app.setVar('varBeratNeto', (Math.round(varBeratNeto * 100000) / 100000).toFixed(5));
app.setVar('varBeratBrutoLk', (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5));
//--- CARI BERAT BOX --------------------------------------------------------------------------------


//--- CARI HARGA BOX --------------------------------------------------------------------------------
var varHargaBox = varCopOk * varBeratBrutoLk;
//app.showToast(varHargaBox);

if(views.vwCalculatorBox.chkIncludePPN.value === false){
    varHargaBox = Math.round(varHargaBox + varHargaWax);}
else{
    varHargaBox = Math.round((varHargaBox + varHargaWax) * 1.1);}
//app.showToast(varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(Math.round(varHargaBox + varHargaWax));
//app.showToast(varHargaBox);
app.setVar('varHargaBox', varHargaBox);
//--- CARI HARGA BOX --------------------------------------------------------------------------------


//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------
var varHargaInput = parseInt(views.vwCalculatorBox.inHargaBox.value);
var varHargaPerKg = Math.round(varHargaInput / varBeratBrutoLk);
var varHasilOngkosKerja = varHargaPerKg - varCop;

app.setVar('varHargaPerKg', varHargaPerKg);
app.setVar('varHasilOngkosKerja', varHasilOngkosKerja);
//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------


//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
app.ProsesHasilBoxA2();
//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------

    },

    ProsesHasilBoxA2: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varResult;

varResult = 'BOX';
varResult += '\n============================';
varResult += '\nTipe = ' + app.store.varTipe;
varResult += '\nFluting = ' + app.store.varFlute;
varResult += '\nUkuran = ' + app.store.varPanjang + ' mm  X  ' + app.store.varLebar + ' mm  X  ' + app.store.varTinggi + ' mm';
varResult += '\nKwalitas = ' + app.store.varKwAll;

varResult += '\n============================';
varResult += '\nUkuran sheet :'
varResult += '\nNeto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheet + ' mm  =  ' + app.store.varLuasSheet + ' m2';
varResult += '\nBruto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheetBruto + ' mm  =  ' + app.store.varLuasSheetBruto + ' m2';

varResult += '\n--------------------------------';
varResult += '\nGramatur = ' + app.store.varTotalGramatur + ' grm/m2';

if(app.store.varDoubleJoint === 0){
     varResult += '\nDouble Join = Tidak';}
else{
     varResult += '\nDouble Join = Ya';}

varResult += '\n--------------------------------';
varResult += '\nLuas sheet :';
varResult += '\nLuas Neto = ' + app.store.varLuasSheet + ' m2';
varResult += '\nLuas Bruto = ' + app.store.varLuasSheetBrutoLk + ' m2';

varResult += '\n--------------------------------';
varResult += '\nBerat Box :';
varResult += '\nBerat Neto = ' + app.store.varBeratNeto + ' kg';
varResult += '\nBerat Bruto = ' + app.store.varBeratBrutoLk + ' kg';

varResult += '\n--------------------------------';
varResult += '\nLebar Kertas & Out :';
if(app.store.varLk1 > 0) {varResult += '\nLebar Kertas 1 = ' + app.store.varLk1 + ' cm, Out = ' + app.store.varOut1}
if(app.store.varLk2 > 0) {varResult += '\nLebar Kertas 2 = ' + app.store.varLk2 + ' cm, Out = ' + app.store.varOut2}
if(app.store.varLk3 > 0) {varResult += '\nLebar Kertas 3 = ' + app.store.varLk3 + ' cm, Out = ' + app.store.varOut3}
if(app.store.varLk4 > 0) {varResult += '\nLebar Kertas 4 = ' + app.store.varLk4 + ' cm, Out = ' + app.store.varOut4}
if(app.store.varLk5 > 0) {varResult += '\nLebar Kertas 5 = ' + app.store.varLk5 + ' cm, Out = ' + app.store.varOut5}
if(app.store.varLk6 > 0) {varResult += '\nLebar Kertas 6 = ' + app.store.varLk6 + ' cm, Out = ' + app.store.varOut6}
if(app.store.varLk7 > 0) {varResult += '\nLebar Kertas 7 = ' + app.store.varLk7 + ' cm, Out = ' + app.store.varOut7}

varResult += '\n--------------------------------';
varResult += '\nStitch = ' + app.store.varStitch;
varResult += '\nHarga Wax = Rp. ' + app.store.varHargaWax + ',-';
varResult += '\nQty Corr = ' + app.store.varQtyCorr + ' Cop';
varResult += '\nRM = ' + app.store.varRM + ' m';

varResult += '\n--------------------------------';
varResult += '\nCOP = Rp. ' + app.store.varCop + ',-';
varResult += '\nCOP OK = Rp. ' + app.store.varCopOk + ',-';
varResult += '\nHarga Box = Rp. ' + app.store.varHargaBox + ',-';

varResult += '\n--------------------------------';
varResult += '\nHarga Per Kg = Rp. ' + app.store.varHargaPerKg + ',-';
varResult += '\nHasil Ongkos Kerja = Rp. ' + app.store.varHasilOngkosKerja + ',-';
varResult += '\n';


app.setVar('varResult', varResult);
    },

    HitungBoxA3: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
app.setVar('varTipe', views.vwCalculatorBox.selTipe.value);

var varFlute = views.vwCalculatorBox.selFlute.value;
app.setVar('varFlute', varFlute);

var varPanjang = parseInt(views.vwCalculatorBox.inPanjang.value);
var varLebar = parseInt(views.vwCalculatorBox.inLebar.value);
var varTinggi = parseInt(views.vwCalculatorBox.inTinggi.value);

app.setVar('varPanjang', varPanjang);
app.setVar('varLebar', varLebar);
app.setVar('varTinggi', varTinggi);


//--- CARI KWALITAS ---------------------------------------------------------------------------------
var varKw1 = views.vwCalculatorBox.selKw1.value;
var varKw2 = views.vwCalculatorBox.selKw2.value;
var varKw3 = views.vwCalculatorBox.selKw3.value;
var varKw4 = views.vwCalculatorBox.selKw4.value;
var varKw5 = views.vwCalculatorBox.selKw5.value;

app.setVar('varKw1', varKw1);
app.setVar('varKw2', varKw2);
app.setVar('varKw3', varKw3);
app.setVar('varKw4', varKw4);
app.setVar('varKw5', varKw5);

var varKwAll = '';

if(varKw1 != null && varKw1 != '-'){varKwAll = varKw1;}
if(varKw2 != null && varKw2 != '-'){varKwAll += ' / ' + varKw2;}
if(varKw3 != null && varKw3 != '-'){varKwAll += ' / ' + varKw3;}
if(varKw4 != null && varKw4 != '-'){varKwAll += ' / ' + varKw4;}
if(varKw5 != null && varKw5 != '-'){varKwAll += ' / ' + varKw5;}

app.setVar('varKwAll', varKwAll);
//--- CARI KWALITAS --------------------------------------------------------------------------------


//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------
var varLidah = 0;

if(varFlute === 'A' || varFlute === 'C'){varLidah = 48;}
else if(varFlute === 'B'){varLidah = 39;}
else if(varFlute === 'E'){varLidah = 36;}
else if(varFlute === 'AB' || varFlute === 'BC'){varLidah = 65;}
else if(varFlute === 'EC'){varLidah = 61;}

app.setVar('varLidah', varLidah);
//--- CARI PANJANG LIDAH ---------------------------------------------------------------------------


//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------
var varPanjangSheet = ((varPanjang + varLebar) * 2) + varLidah;
var varLebarSheet = 0;
var varPanjangSheetBruto = varPanjangSheet + 10;
app.setVar('varPanjangSheetBruto', varPanjangSheetBruto);

if(varFlute === 'A'){
     varLebarSheet = (((varLebar / 2) + 5) * 2) + (varTinggi + 9);}
else if(varFlute === 'B'){
     varLebarSheet = (((varLebar / 2) + 2) * 2) + (varTinggi + 5);}
else if(varFlute === 'C'){
     varLebarSheet = (((varLebar / 2) + 4) * 2) + (varTinggi + 8);}
else if(varFlute === 'E'){
     varLebarSheet = (((varLebar / 2) + 1) * 2) + (varTinggi + 4);}
else if(varFlute === 'AB' || varFlute === 'BC'){
     varLebarSheet = (((varLebar / 2) + 6) * 2) + (varTinggi + 14);}
else if(varFlute === 'EC'){
     varLebarSheet = (((varLebar / 2) + 5) * 2) + (varTinggi + 12);}

app.setVar('varLebarSheet', varLebarSheet);
//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------


//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------
var varDoubleJoint = 0;
app.setVar('varDoubleJoint', 0);    //NON DOUBLE JOIN

if(varPanjangSheet >= 2800)
{
     varDoubleJoint = 1;
     app.setVar('varDoubleJoint', 1);     //DOUBLE JOIN

     if(varFlute === 'A'){
          varPanjangSheet = 35 + (varPanjang + 5) + (varLebar + 1);}
     else if(varFlute === 'B'){
          varPanjangSheet = 30 + (varPanjang + 3) + varLebar;}
     else if (varFlute === 'C'){
          varPanjangSheet = 35 + (varPanjang + 4) + (varLebar + 1);}
     else if(varFlute === 'E'){
          varPanjangSheet = 30 + (varPanjang + 2) + varLebar;}
     else if(varFlute === 'AB'){
          varPanjangSheet = 40 + (varPanjang + 8) + (varLebar + 5);}
     else if(varFlute === 'BC'){
          varPanjangSheet = 40 + (varPanjang + 7) + (varLebar + 4);}
     else if(varFlute === 'EC'){
          varPanjangSheet = 40 + (varPanjang + 6) + (varLebar + 3);}
}

app.setVar('varPanjangSheet', varPanjangSheet);
app.setVar('varDoubleJoint', varDoubleJoint);
//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------


//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------
var varJ = 0;
var varP1 = 0;
var varL1 = 0;
var varP2 = 0;
var varL2 = 0;
var varT = 0;
var varF1 = 0;
var varF2 = 0;
var varP = 0;
var varL = 0;

if(varFlute === 'A')
{
     if(varDoubleJoint === 0){
        varJ = 35;
        varP1 = varPanjang + 5;
        varL1 = varLebar + 5;
        varP2 = varPanjang + 5;
        varL2 = varLebar + 2;
        varT = varTinggi + 9;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 35;
        varP1 = varPanjang + 5;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 2;
        varT = varTinggi + 9;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
}
else if(varFlute === 'B')
{
    if(varDoubleJoint === 0){
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = varLebar + 3;
        varP2 = varPanjang + 3;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 30;
        varP1 = varPanjang + 3;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 0;
        varT = varTinggi + 5;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
}
else if(varFlute === 'C')
{
     if(varDoubleJoint === 0){
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = varLebar + 4;
        varP2 = varPanjang + 4;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 35;
        varP1 = varPanjang + 4;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 1;
        varT = varTinggi + 8;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
}
else if(varFlute === 'E')
{
    if(varDoubleJoint === 0){
        varJ = 30;
        varP1 = varPanjang + 2;
        varL1 = varLebar + 2;
        varP2 = varPanjang + 2;
        varL2 = varLebar + 0;
        varT = varTinggi + 4;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 30;
        varP1 = varPanjang + 2;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 0;
        varT = varTinggi + 4;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
}
else if(varFlute === 'AB')
{
     if(varDoubleJoint === 0){
        varJ = 40;
        varP1 = varPanjang + 8;
        varL1 = varLebar + 8;
        varP2 = varPanjang + 8;
        varL2 = varLebar + 5;
        varT = varTinggi + 14;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 40;
        varP1 = varPanjang + 8;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 5;
        varT = varTinggi + 14;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
}
else if(varFlute === 'BC')
{
     if(varDoubleJoint === 0){
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = varLebar + 7;
        varP2 = varPanjang + 7;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 40;
        varP1 = varPanjang + 7;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 4;
        varT = varTinggi + 14;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
}
else if(varFlute === 'EC')
{
     if(varDoubleJoint === 0){
        varJ = 40;
        varP1 = varPanjang + 6;
        varL1 = varLebar + 6;
        varP2 = varPanjang + 6;
        varL2 = varLebar + 3;
        varT = varTinggi + 12;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
    else{
        varJ = 40;
        varP1 = varPanjang + 6;
        varL1 = 0;
        varP2 = 0;
        varL2 = varLebar + 3;
        varT = varTinggi + 12;
        varF1 = varLebar;
        varF2 = varLebar;
        varP = varJ + varP1 + varL1 + varP2 + varL2;
        varL = varF1 + varT + varF2;}
}

app.setVar('varJ', varJ);
app.setVar('varP1', varP1);
app.setVar('varL1', varL1);
app.setVar('varP2', varP2);
app.setVar('varL2', varL2);
app.setVar('varT', varT);
app.setVar('varF1', varF1);
app.setVar('varF2', varF2);
app.setVar('varP', varP);
app.setVar('varL', varL);
//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------


//--- CARI LK & OUT --------------------------------------------------------------------------------
var varOut = 7;
var varHasilLebar = (varLebarSheet * varOut) + 20;
var varLebarKertas = 0;

var varLk1 = 0;
var varLk2 = 0;
var varLk3 = 0;
var varLk4 = 0;
var varLk5 = 0;
var varLk6 = 0;
var varLk7 = 0;

var varOut1 = 0;
var varOut2 = 0;
var varOut3 = 0;
var varOut4 = 0;
var varOut5 = 0;
var varOut6 = 0;
var varOut7 = 0;

do
{
    if(varHasilLebar <= 2500)
    {
        varLebarKertas = app.CariLebarKertas(varHasilLebar);

        if(varLk1 === 0){varLk1 = varLebarKertas; varOut1 = varOut}
        else if(varLk2 === 0){varLk2 = varLebarKertas; varOut2 = varOut}
        else if(varLk3 === 0){varLk3 = varLebarKertas; varOut3 = varOut}
        else if(varLk4 === 0){varLk4 = varLebarKertas; varOut4 = varOut}
        else if(varLk5 === 0){varLk5 = varLebarKertas; varOut5 = varOut}
        else if(varLk6 === 0){varLk6 = varLebarKertas; varOut6 = varOut}
        else if(varLk7 === 0){varLk7 = varLebarKertas; varOut7 = varOut}

        if(varLk7 > 0){break};
    }

    varOut -= 1
    varHasilLebar = (varLebarSheet * varOut) + 20
}
while (varHasilLebar >= 900 && varOut > 0);

app.setVar('varLk1', varLk1); app.setVar('varOut1', varOut1);
app.setVar('varLk2', varLk2); app.setVar('varOut2', varOut2);
app.setVar('varLk3', varLk3); app.setVar('varOut3', varOut3);
app.setVar('varLk4', varLk4); app.setVar('varOut4', varOut4);
app.setVar('varLk5', varLk5); app.setVar('varOut5', varOut5);
app.setVar('varLk6', varLk6); app.setVar('varOut6', varOut6);
app.setVar('varLk7', varLk7); app.setVar('varOut7', varOut7);
//--- CARI LK & OUT --------------------------------------------------------------------------------


//--- CARI LUAS SHEET ------------------------------------------------------------------------------
var varLuasSheet = (varPanjangSheet * varLebarSheet) / 1000000;
varLuasSheet = (Math.round(varLuasSheet * 100000) / 100000).toFixed(5);

var varLuasSheetBruto = ((varPanjangSheet + 10) * varLebarSheet) / 1000000;
varLuasSheetBruto = (Math.round(varLuasSheetBruto * 100000) / 100000).toFixed(5);

var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * (varPanjangSheet + 10) / 1000000;
varLuasSheetBrutoLk = (Math.round(varLuasSheetBrutoLk * 100000) / 100000).toFixed(5);

app.setVar('varLuasSheet', varLuasSheet);
app.setVar('varLuasSheetBruto', varLuasSheetBruto);
app.setVar('varLuasSheetBrutoLk', varLuasSheetBrutoLk);
//--- CARI LUAS SHEET ------------------------------------------------------------------------------


//--- CARI GRAMATURE --------------------------------------------------------------------------------
var varGsm1 = 0;
var varGsm2 = 0;
var varGsm3 = 0;
var varGsm4 = 0;
var varGsm5 = 0;
var varTotalGramatur = 0;

if(varFlute === 'A'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'B'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'C'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'E'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'AB'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'BC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'EC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

varTotalGramatur = (Math.round(varTotalGramatur * 100000) / 100000).toFixed(5)

app.setVar('varTotalGramatur', varTotalGramatur);
//--- CARI GRAMATURE --------------------------------------------------------------------------------


//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------
var varStitch = 0;

if(varTinggi > 0){
    varStitch = Math.round((varTinggi / 55) + 1);}
else{
    varStitch = 0;}

app.setVar('varStitch', varStitch);
//--- CARI JUMLAH STITCH ----------------------------------------------------------------------------


//--- CARI HARGA WAX --------------------------------------------------------------------------------
var varHarga = app.CariHargaWax(views.vwCalculatorBox.selWax.value);

var varHargaWax = Math.round(varLuasSheetBrutoLk * varHarga);

app.setVar('varHargaWax', varHargaWax);
//--- CARI HARGA WAX --------------------------------------------------------------------------------


//--- CARI QTY CORR ---------------------------------------------------------------------------------
var varQty = parseInt(views.vwCalculatorBox.inQty.value);
var varPersen = parseInt(views.vwCalculatorBox.inToleransi.value) / 100;
var varQtyCorr = 0;

varQtyCorr = Math.round((varQty + (varQty * varPersen)) / varOut1);

app.setVar('varQtyCorr', varQtyCorr);
//--- CARI QTY CORR ---------------------------------------------------------------------------------


//--- CARI RM --------------------------------------------------------------------------------------
var varRM = 0;

if(varDoubleJoint === 0){
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000));}
else{
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000) * 2);}

app.setVar('varRM', varRM);
//--- CARI RM --------------------------------------------------------------------------------------


//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------
var varHrgKts1 = 0;
var varHrgKts2 = 0;
var varHrgKts3 = 0;
var varHrgKts4 = 0;
var varHrgKts5 = 0;

var varHrgCop1 = 0;
var varHrgCop2 = 0;
var varHrgCop3 = 0;
var varHrgCop4 = 0;
var varHrgCop5 = 0;
var varTotalHargaKertas = 0;


if(varFlute === 'A'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'B'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'C'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'E'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'AB'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'BC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'EC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

var varCop = Math.round(varTotalHargaKertas / varTotalGramatur);
var varCopOk = Math.round(varCop + parseInt(views.vwCalculatorBox.inOngkosKerja.value));

app.setVar('varCop', varCop);
app.setVar('varCopOk', varCopOk);
//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------


//--- CARI BERAT BOX --------------------------------------------------------------------------------
var varBeratNeto = 0;
var varBeratBrutoLk = 0;

if(varDoubleJoint == 0){
    varBeratNeto = varLuasSheet * varTotalGramatur;
    varBeratBrutoLk = varLuasSheetBrutoLk * varTotalGramatur;}
else{
    varBeratNeto = (varLuasSheet * varTotalGramatur) * 2;
    varBeratBrutoLk = (varLuasSheetBrutoLk * varTotalGramatur) * 2;}

app.setVar('varBeratNeto', (Math.round(varBeratNeto * 100000) / 100000).toFixed(5));
app.setVar('varBeratBrutoLk', (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5));
//--- CARI BERAT BOX --------------------------------------------------------------------------------


//--- CARI HARGA BOX --------------------------------------------------------------------------------
var varHargaBox = varCopOk * varBeratBrutoLk;
//app.showToast(varHargaBox);

if(views.vwCalculatorBox.chkIncludePPN.value === false){
    varHargaBox = Math.round(varHargaBox + varHargaWax);}
else{
    varHargaBox = Math.round((varHargaBox + varHargaWax) * 1.1);}
//app.showToast(varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(varHargaBox + varHargaWax);
//app.showToast(Math.round(varHargaBox + varHargaWax));
//app.showToast(varHargaBox);
app.setVar('varHargaBox', varHargaBox);
//--- CARI HARGA BOX --------------------------------------------------------------------------------


//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------
var varHargaInput = parseInt(views.vwCalculatorBox.inHargaBox.value);
var varHargaPerKg = Math.round(varHargaInput / varBeratBrutoLk);
var varHasilOngkosKerja = varHargaPerKg - varCop;

app.setVar('varHargaBoxPerKg', varHargaPerKg);
app.setVar('varHasilOngkosKerja', varHasilOngkosKerja);
//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------


//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
app.ProsesHasilBoxA3();
//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------

    },

    ProsesHasilBoxA3: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varResult;

varResult = 'BOX';
varResult += '\n============================';
varResult += '\nTipe = ' + app.store.varTipe;
varResult += '\nFluting = ' + app.store.varFlute;
varResult += '\nUkuran = ' + app.store.varPanjang + ' mm  X  ' + app.store.varLebar + ' mm  X  ' + app.store.varTinggi + ' mm';
varResult += '\nKwalitas = ' + app.store.varKwAll;

varResult += '\n============================';
varResult += '\nUkuran sheet :'
varResult += '\nNeto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheet + ' mm  =  ' + app.store.varLuasSheet + ' m2';
varResult += '\nBruto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheetBruto + ' mm  =  ' + app.store.varLuasSheetBruto + ' m2';

varResult += '\n--------------------------------';
varResult += '\nGramatur = ' + app.store.varTotalGramatur + ' grm/m2';

if(app.store.varDoubleJoint === 0){
     varResult += '\nDouble Join = Tidak';}
else{
     varResult += '\nDouble Join = Ya';}

varResult += '\n--------------------------------';
varResult += '\nLuas sheet :';
varResult += '\nLuas Neto = ' + app.store.varLuasSheet + ' m2';
varResult += '\nLuas Bruto = ' + app.store.varLuasSheetBrutoLk + ' m2';

varResult += '\n--------------------------------';
varResult += '\nBerat Box :';
varResult += '\nBerat Neto = ' + app.store.varBeratNeto + ' kg';
varResult += '\nBerat Bruto = ' + app.store.varBeratBrutoLk + ' kg';

varResult += '\n--------------------------------';
varResult += '\nLebar Kertas & Out :';
if(app.store.varLk1 > 0) {varResult += '\nLebar Kertas 1 = ' + app.store.varLk1 + ' cm, Out = ' + app.store.varOut1}
if(app.store.varLk2 > 0) {varResult += '\nLebar Kertas 2 = ' + app.store.varLk2 + ' cm, Out = ' + app.store.varOut2}
if(app.store.varLk3 > 0) {varResult += '\nLebar Kertas 3 = ' + app.store.varLk3 + ' cm, Out = ' + app.store.varOut3}
if(app.store.varLk4 > 0) {varResult += '\nLebar Kertas 4 = ' + app.store.varLk4 + ' cm, Out = ' + app.store.varOut4}
if(app.store.varLk5 > 0) {varResult += '\nLebar Kertas 5 = ' + app.store.varLk5 + ' cm, Out = ' + app.store.varOut5}
if(app.store.varLk6 > 0) {varResult += '\nLebar Kertas 6 = ' + app.store.varLk6 + ' cm, Out = ' + app.store.varOut6}
if(app.store.varLk7 > 0) {varResult += '\nLebar Kertas 7 = ' + app.store.varLk7 + ' cm, Out = ' + app.store.varOut7}

varResult += '\n--------------------------------';
varResult += '\nStitch = ' + app.store.varStitch;
varResult += '\nHarga Wax = Rp. ' + app.store.varHargaWax + ',-';
varResult += '\nQty Corr = ' + app.store.varQtyCorr + ' Cop';
varResult += '\nRM = ' + app.store.varRM + ' m';

varResult += '\n--------------------------------';
varResult += '\nCOP = Rp. ' + app.store.varCop + ',-';
varResult += '\nCOP OK = Rp. ' + app.store.varCopOk + ',-';
varResult += '\nHarga Box = Rp. ' + app.store.varHargaBox + ',-';

varResult += '\n--------------------------------';
varResult += '\nHarga Per Kg = Rp. ' + app.store.varHargaPerKg + ',-';
varResult += '\nHasil Ongkos Kerja = Rp. ' + app.store.varHasilOngkosKerja + ',-';
varResult += '\n';


app.setVar('varResult', varResult);
    },

    HitungSheet: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
app.setVar('varTipe', views.vwCalculatorSheet.selTipe.value);

var varFlute = views.vwCalculatorSheet.selFlute.value;
app.setVar('varFlute', varFlute);

var varPanjang = parseInt(views.vwCalculatorSheet.inPanjang.value);
var varLebar = parseInt(views.vwCalculatorSheet.inLebar.value);
//var varTinggi = parseInt(views.vwCalculatorBox.inTinggi.value);

app.setVar('varPanjang', varPanjang);
app.setVar('varLebar', varLebar);
app.setVar('varTinggi', 0);


//--- CARI KWALITAS ---------------------------------------------------------------------------------
var varKw1 = views.vwCalculatorSheet.selKw1.value;
var varKw2 = views.vwCalculatorSheet.selKw2.value;
var varKw3 = views.vwCalculatorSheet.selKw3.value;
var varKw4 = views.vwCalculatorSheet.selKw4.value;
var varKw5 = views.vwCalculatorSheet.selKw5.value;

app.setVar('varKw1', varKw1);
app.setVar('varKw2', varKw2);
app.setVar('varKw3', varKw3);
app.setVar('varKw4', varKw4);
app.setVar('varKw5', varKw5);

var varKwAll = '';

if(varKw1 != null && varKw1 != '-'){varKwAll = varKw1;}
if(varKw2 != null && varKw2 != '-'){varKwAll += ' / ' + varKw2;}
if(varKw3 != null && varKw3 != '-'){varKwAll += ' / ' + varKw3;}
if(varKw4 != null && varKw4 != '-'){varKwAll += ' / ' + varKw4;}
if(varKw5 != null && varKw5 != '-'){varKwAll += ' / ' + varKw5;}

app.setVar('varKwAll', varKwAll);
//--- CARI KWALITAS --------------------------------------------------------------------------------


//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------
var varPanjangSheet = varPanjang;
var varPanjangSheetBruto = varPanjangSheet + 10;
var varLebarSheet = varLebar;

app.setVar('varPanjangSheet', varPanjangSheet);
app.setVar('varPanjangSheetBruto', varPanjangSheetBruto);
app.setVar('varLebarSheet', varLebarSheet);
//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------


//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------
//var varDoubleJoint = 0;
//app.setVar('varDoubleJoint', 0);    //NON DOUBLE JOIN
/*
if(varPanjangSheet >= 2800)
{
     varDoubleJoint = 1;
     app.setVar('varDoubleJoint', 1);     //DOUBLE JOIN

     if(varFlute == 'A' || varFlute == 'C'){
          varPanjangSheet = 35 + (varPanjang + 4) + (varLebar + 1);}
     else if(varFlute == 'B' || varFlute == 'E'){
          varPanjangSheet = 30 + (varPanjang + 3) + varLebar;}
     else{    //ABF/BCF/ECF
          varPanjangSheet = 40 + (varPanjang + 7) + (varLebar + 4);}
}
*/
//app.setVar('varPanjangSheet', varPanjangSheet);
//app.setVar('varDoubleJoint', varDoubleJoint);
//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------


//--- CARI HITUNGAN SHEET -----------------------------------------------------------------------------
var varP = varPanjangSheet;
var varL = varLebarSheet;

app.setVar('varP', varP);
app.setVar('varL', varL);
//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------


//--- CARI LK & OUT --------------------------------------------------------------------------------
var varOut = 7;
var varHasilLebar = (varLebarSheet * varOut) + 20;
var varLebarKertas = 0;

var varLk1 = 0;
var varLk2 = 0;
var varLk3 = 0;
var varLk4 = 0;
var varLk5 = 0;
var varLk6 = 0;
var varLk7 = 0;

var varOut1 = 0;
var varOut2 = 0;
var varOut3 = 0;
var varOut4 = 0;
var varOut5 = 0;
var varOut6 = 0;
var varOut7 = 0;

do
{
    if(varHasilLebar <= 2500)
    {
        varLebarKertas = app.CariLebarKertas(varHasilLebar);

        if(varLk1 === 0){varLk1 = varLebarKertas; varOut1 = varOut}
        else if(varLk2 === 0){varLk2 = varLebarKertas; varOut2 = varOut}
        else if(varLk3 === 0){varLk3 = varLebarKertas; varOut3 = varOut}
        else if(varLk4 === 0){varLk4 = varLebarKertas; varOut4 = varOut}
        else if(varLk5 === 0){varLk5 = varLebarKertas; varOut5 = varOut}
        else if(varLk6 === 0){varLk6 = varLebarKertas; varOut6 = varOut}
        else if(varLk7 === 0){varLk7 = varLebarKertas; varOut7 = varOut}

        if(varLk7 > 0){break};
    }

    varOut -= 1
    varHasilLebar = (varLebarSheet * varOut) + 20
}
while (varHasilLebar >= 900 && varOut > 0);

app.setVar('varLk1', varLk1); app.setVar('varOut1', varOut1);
app.setVar('varLk2', varLk2); app.setVar('varOut2', varOut2);
app.setVar('varLk3', varLk3); app.setVar('varOut3', varOut3);
app.setVar('varLk4', varLk4); app.setVar('varOut4', varOut4);
app.setVar('varLk5', varLk5); app.setVar('varOut5', varOut5);
app.setVar('varLk6', varLk6); app.setVar('varOut6', varOut6);
app.setVar('varLk7', varLk7); app.setVar('varOut7', varOut7);
//--- CARI LK & OUT --------------------------------------------------------------------------------


//--- CARI LUAS SHEET ------------------------------------------------------------------------------
var varLuasSheet = (varPanjangSheet * varLebarSheet) / 1000000;
varLuasSheet = (Math.round(varLuasSheet * 100000) / 100000).toFixed(5);

var varLuasSheetBruto = ((varPanjangSheet + 10) * varLebarSheet) / 1000000;
varLuasSheetBruto = (Math.round(varLuasSheetBruto * 100000) / 100000).toFixed(5);

//var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * (varPanjangSheet + 10) / 1000000;
var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * varPanjangSheetBruto / 1000000;
varLuasSheetBrutoLk = (Math.round(varLuasSheetBrutoLk * 100000) / 100000).toFixed(5);

app.setVar('varLuasSheet', varLuasSheet);
app.setVar('varLuasSheetBruto', varLuasSheetBruto);
app.setVar('varLuasSheetBrutoLk', varLuasSheetBrutoLk);
//--- CARI LUAS SHEET ------------------------------------------------------------------------------


//--- CARI GRAMATURE --------------------------------------------------------------------------------
var varGsm1 = 0;
var varGsm2 = 0;
var varGsm3 = 0;
var varGsm4 = 0;
var varGsm5 = 0;
var varTotalGramatur = 0;

if(varFlute === 'A'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'B'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'C'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'E'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'AB'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'BC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'EC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

varTotalGramatur = (Math.round(varTotalGramatur * 100000) / 100000).toFixed(5)

app.setVar('varTotalGramatur', varTotalGramatur);
//--- CARI GRAMATURE --------------------------------------------------------------------------------


//--- CARI HARGA WAX --------------------------------------------------------------------------------
var varHarga = app.CariHargaWax(views.vwCalculatorSheet.selWax.value);

var varHargaWax = Math.round(varLuasSheetBrutoLk * varHarga);

app.setVar('varHargaWax', varHargaWax);
//--- CARI HARGA WAX --------------------------------------------------------------------------------


//--- CARI QTY CORR ---------------------------------------------------------------------------------
var varQty = parseInt(views.vwCalculatorSheet.inQty.value);
var varPersen = parseInt(views.vwCalculatorSheet.inToleransi.value) / 100;
var varQtyCorr = 0;

varQtyCorr = Math.round((varQty + (varQty * varPersen)) / varOut1);

app.setVar('varQtyCorr', varQtyCorr);
//--- CARI QTY CORR ---------------------------------------------------------------------------------


//--- CARI RM --------------------------------------------------------------------------------------
var varRM = 0;

//if(varDoubleJoint === 0){
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000));//}
//else{
//    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000) * 2);}

app.setVar('varRM', varRM);
//--- CARI RM --------------------------------------------------------------------------------------


//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------
var varHrgKts1 = 0;
var varHrgKts2 = 0;
var varHrgKts3 = 0;
var varHrgKts4 = 0;
var varHrgKts5 = 0;

var varHrgCop1 = 0;
var varHrgCop2 = 0;
var varHrgCop3 = 0;
var varHrgCop4 = 0;
var varHrgCop5 = 0;
var varTotalHargaKertas = 0;


if(varFlute === 'A'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'B'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'C'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'E'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'AB'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'BC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'EC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

var varCop = Math.round(varTotalHargaKertas / varTotalGramatur);
//var varCopOk = Math.round(varCop + parseInt(views.vwCalculatorSheet.inOngkosKerja.value));

app.setVar('varCop', varCop);
//app.setVar('varCopOk', varCopOk);
//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------


//--- CARI BERAT BOX --------------------------------------------------------------------------------
var varBeratNeto = 0;
var varBeratBruto = 0;
var varBeratBrutoLk = 0;

//if(varDoubleJoint == 0){
    varBeratNeto = varLuasSheet * varTotalGramatur;
    varBeratNeto = (Math.round(varBeratNeto * 100000) / 100000).toFixed(5);

    varBeratBruto = varLuasSheetBruto * varTotalGramatur;//}
    varBeratBruto = (Math.round(varBeratBruto * 100000) / 100000).toFixed(5);

    varBeratBrutoLk = varLuasSheetBrutoLk * varTotalGramatur;//}
    varBeratBrutoLk = (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5);
//else{
//    varBeratNeto = (varLuasSheet * varTotalGramatur) * 2;
//    varBeratBrutoLk = (varLuasSheetBrutoLk * varTotalGramatur) * 2;}

//app.setVar('varBeratNeto', (Math.round(varBeratNeto * 100000) / 100000).toFixed(5));
//app.setVar('varBeratBrutoLk', (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5));
app.setVar('varBeratNeto', varBeratNeto);
app.setVar('varBeratBruto', varBeratBruto);
app.setVar('varBeratBrutoLk', varBeratBrutoLk);
//--- CARI BERAT BOX --------------------------------------------------------------------------------


//--- CARI HARGA SHEET ------------------------------------------------------------------------------
/*//var varHargaSheet = varCopOk * varBeratBrutoLk;
var varHargaSheet = varCop * varBeratBrutoLk;
//app.showToast(varHargaSheet);

if(views.vwCalculatorSheet.chkIncludePPN.value === false){
    varHargaSheet = Math.round(varHargaSheet + varHargaWax);}
else{
    varHargaSheet = Math.round((varHargaSheet + varHargaWax) * 1.1);}
//app.showToast(varHargaWax);
//app.showToast(varHargaSheet + varHargaWax);
//app.showToast(varHargaSheet + varHargaWax);
//app.showToast(Math.round(varHargaSheet + varHargaWax));
//app.showToast(varHargaSheet);
app.setVar('varHargaSheet', varHargaSheet);
*/
var varHargaIndex = parseInt(views.vwCalculatorSheet.inHargaIndex.value);
var varPotongan = parseInt(views.vwCalculatorSheet.inPotongan.value);

var varHargaSheet = (varLuasSheet * varHargaIndex) * (varPotongan / 100);
varHargaSheet = (varLuasSheet * varHargaIndex) - varHargaSheet;
varHargaSheet = Math.round(varHargaSheet + varHargaWax);

app.setVar('varHargaSheet', varHargaSheet);


var varHargaSheetBruto = (varLuasSheetBrutoLk * varHargaIndex) * (varPotongan / 100);
varHargaSheetBruto = (varLuasSheetBrutoLk * varHargaIndex) - varHargaSheetBruto;
varHargaSheetBruto = Math.round(varHargaSheetBruto + varHargaWax);

app.setVar('varHargaSheetBruto', varHargaSheetBruto);
//--- CARI HARGA BOX --------------------------------------------------------------------------------


//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------
var varHargaInput = parseInt(views.vwCalculatorSheet.inHargaSheet.value);
var varHargaPerKg = Math.round(varHargaInput / varBeratBrutoLk);
var varHasilOngkosKerja = varHargaPerKg - varCop;

app.setVar('varHargaPerKg', varHargaPerKg);
app.setVar('varHasilOngkosKerja', varHasilOngkosKerja);
//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------


//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
app.ProsesHasilSheet();
//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------

    },

    ProsesHasilSheet: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varResult;

varResult = 'SHEET';
varResult += '\n============================';
varResult += '\nTipe = ' + app.store.varTipe;
varResult += '\nFluting = ' + app.store.varFlute;
varResult += '\nUkuran = ' + app.store.varPanjang + ' mm  X  ' + app.store.varLebar + ' mm';
varResult += '\nKwalitas = ' + app.store.varKwAll;

varResult += '\n============================';
varResult += '\nUkuran sheet :'
varResult += '\nNeto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheet + ' mm  =  ' + app.store.varLuasSheet + ' m2';
varResult += '\nBruto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheetBruto + ' mm  =  ' + app.store.varLuasSheetBruto + ' m2';

varResult += '\n--------------------------------';
varResult += '\nGramatur = ' + app.store.varTotalGramatur + ' grm/m2';
/*
if(app.store.varDoubleJoint === 0){
     varResult += '\nDouble Join = Tidak';}
else{
     varResult += '\nDouble Join = Ya';}
*/
varResult += '\n--------------------------------';
varResult += '\nLuas sheet :';
varResult += '\nLuas Neto = ' + app.store.varLuasSheet + ' m2';
varResult += '\nLuas Bruto = ' + app.store.varLuasSheetBrutoLk + ' m2';

varResult += '\n--------------------------------';
varResult += '\nBerat Sheet :';
varResult += '\nBerat Neto = ' + app.store.varBeratNeto + ' kg';
varResult += '\nBerat Bruto = ' + app.store.varBeratBrutoLk + ' kg';

varResult += '\n--------------------------------';
varResult += '\nLebar Kertas & Out :';
if(app.store.varLk1 > 0) {varResult += '\nLebar Kertas 1 = ' + app.store.varLk1 + ' cm, Out = ' + app.store.varOut1}
if(app.store.varLk2 > 0) {varResult += '\nLebar Kertas 2 = ' + app.store.varLk2 + ' cm, Out = ' + app.store.varOut2}
if(app.store.varLk3 > 0) {varResult += '\nLebar Kertas 3 = ' + app.store.varLk3 + ' cm, Out = ' + app.store.varOut3}
if(app.store.varLk4 > 0) {varResult += '\nLebar Kertas 4 = ' + app.store.varLk4 + ' cm, Out = ' + app.store.varOut4}
if(app.store.varLk5 > 0) {varResult += '\nLebar Kertas 5 = ' + app.store.varLk5 + ' cm, Out = ' + app.store.varOut5}
if(app.store.varLk6 > 0) {varResult += '\nLebar Kertas 6 = ' + app.store.varLk6 + ' cm, Out = ' + app.store.varOut6}
if(app.store.varLk7 > 0) {varResult += '\nLebar Kertas 7 = ' + app.store.varLk7 + ' cm, Out = ' + app.store.varOut7}

varResult += '\n--------------------------------';
//varResult += '\nStitch = ' + app.store.varStitch;
varResult += '\nHarga Wax = Rp. ' + app.store.varHargaWax + ',-';
varResult += '\nQty Corr = ' + app.store.varQtyCorr + ' Cop';
varResult += '\nRM = ' + app.store.varRM + ' m';

varResult += '\n--------------------------------';
varResult += '\nCOP = Rp. ' + app.store.varCop + ',-';
//varResult += '\nCOP OK = Rp. ' + app.store.varCopOk + ',-';
varResult += '\nHarga Sheet Neto = Rp. ' + app.store.varHargaSheet + ',-';
varResult += '\nHarga Sheet Bruto = Rp. ' + app.store.varHargaSheetBruto + ',-';

varResult += '\n--------------------------------';
varResult += '\nHarga Per Kg = Rp. ' + app.store.varHargaPerKg + ',-';
varResult += '\nHasil Ongkos Kerja = Rp. ' + app.store.varHasilOngkosKerja + ',-';
varResult += '\n';


app.setVar('varResult', varResult);
    },

    HitungDC: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
//app.setVar('varTipe', views.vwCalculatorDC.selTipe.value);
app.setVar('varTipe', 'DC');

var varFlute = views.vwCalculatorDC.selFlute.value;
app.setVar('varFlute', varFlute);

var varPanjang = parseInt(views.vwCalculatorDC.inPanjang.value);
var varLebar = parseInt(views.vwCalculatorDC.inLebar.value);
//var varTinggi = parseInt(views.vwCalculatorDC.inTinggi.value);

app.setVar('varPanjang', varPanjang);
app.setVar('varLebar', varLebar);
app.setVar('varTinggi', 0);


//--- CARI KWALITAS ---------------------------------------------------------------------------------
var varKw1 = views.vwCalculatorDC.selKw1.value;
var varKw2 = views.vwCalculatorDC.selKw2.value;
var varKw3 = views.vwCalculatorDC.selKw3.value;
var varKw4 = views.vwCalculatorDC.selKw4.value;
var varKw5 = views.vwCalculatorDC.selKw5.value;

app.setVar('varKw1', varKw1);
app.setVar('varKw2', varKw2);
app.setVar('varKw3', varKw3);
app.setVar('varKw4', varKw4);
app.setVar('varKw5', varKw5);

var varKwAll = '';

if(varKw1 != null && varKw1 != '-'){varKwAll = varKw1;}
if(varKw2 != null && varKw2 != '-'){varKwAll += ' / ' + varKw2;}
if(varKw3 != null && varKw3 != '-'){varKwAll += ' / ' + varKw3;}
if(varKw4 != null && varKw4 != '-'){varKwAll += ' / ' + varKw4;}
if(varKw5 != null && varKw5 != '-'){varKwAll += ' / ' + varKw5;}

app.setVar('varKwAll', varKwAll);
//--- CARI KWALITAS --------------------------------------------------------------------------------


//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------
var varPanjangSheet = varPanjang;
var varPanjangSheetBruto = varPanjangSheet + 10;
var varLebarSheet = varLebar;

app.setVar('varPanjangSheet', varPanjangSheet);
app.setVar('varPanjangSheetBruto', varPanjangSheetBruto);
app.setVar('varLebarSheet', varLebarSheet);
//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------


//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------
var varDoubleJoint = 0;
app.setVar('varDoubleJoint', 0);    //NON DOUBLE JOIN

if(varPanjangSheet >= 2800)
{
     varDoubleJoint = 1;
     app.setVar('varDoubleJoint', 1);     //DOUBLE JOIN
/*
     if(varFlute == 'A' || varFlute == 'C'){
          varPanjangSheet = 35 + (varPanjang + 4) + (varLebar + 1);}
     else if(varFlute == 'B' || varFlute == 'E'){
          varPanjangSheet = 30 + (varPanjang + 3) + varLebar;}
     else{    //ABF/BCF/ECF
          varPanjangSheet = 40 + (varPanjang + 7) + (varLebar + 4);}*/
}

//app.setVar('varPanjangSheet', varPanjangSheet);
//app.setVar('varDoubleJoint', varDoubleJoint);
//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------


//--- CARI HITUNGAN SHEET -----------------------------------------------------------------------------
var varP = varPanjangSheet;
var varL = varLebarSheet;

app.setVar('varP', varP);
app.setVar('varL', varL);
//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------


//--- CARI LK & OUT --------------------------------------------------------------------------------
var varOut = 7;
var varHasilLebar = (varLebarSheet * varOut) + 20;
var varLebarKertas = 0;

var varLk1 = 0;
var varLk2 = 0;
var varLk3 = 0;
var varLk4 = 0;
var varLk5 = 0;
var varLk6 = 0;
var varLk7 = 0;

var varOut1 = 0;
var varOut2 = 0;
var varOut3 = 0;
var varOut4 = 0;
var varOut5 = 0;
var varOut6 = 0;
var varOut7 = 0;

do
{
    if(varHasilLebar <= 2500)
    {
        varLebarKertas = app.CariLebarKertas(varHasilLebar);

        if(varLk1 === 0){varLk1 = varLebarKertas; varOut1 = varOut}
        else if(varLk2 === 0){varLk2 = varLebarKertas; varOut2 = varOut}
        else if(varLk3 === 0){varLk3 = varLebarKertas; varOut3 = varOut}
        else if(varLk4 === 0){varLk4 = varLebarKertas; varOut4 = varOut}
        else if(varLk5 === 0){varLk5 = varLebarKertas; varOut5 = varOut}
        else if(varLk6 === 0){varLk6 = varLebarKertas; varOut6 = varOut}
        else if(varLk7 === 0){varLk7 = varLebarKertas; varOut7 = varOut}

        if(varLk7 > 0){break};
    }

    varOut -= 1
    varHasilLebar = (varLebarSheet * varOut) + 20
}
while (varHasilLebar >= 900 && varOut > 0);

app.setVar('varLk1', varLk1); app.setVar('varOut1', varOut1);
app.setVar('varLk2', varLk2); app.setVar('varOut2', varOut2);
app.setVar('varLk3', varLk3); app.setVar('varOut3', varOut3);
app.setVar('varLk4', varLk4); app.setVar('varOut4', varOut4);
app.setVar('varLk5', varLk5); app.setVar('varOut5', varOut5);
app.setVar('varLk6', varLk6); app.setVar('varOut6', varOut6);
app.setVar('varLk7', varLk7); app.setVar('varOut7', varOut7);
//--- CARI LK & OUT --------------------------------------------------------------------------------


//--- CARI LUAS SHEET ------------------------------------------------------------------------------
var varLuasSheet = (varPanjangSheet * varLebarSheet) / 1000000;
varLuasSheet = (Math.round(varLuasSheet * 100000) / 100000).toFixed(5);

var varLuasSheetBruto = ((varPanjangSheet + 10) * varLebarSheet) / 1000000;
varLuasSheetBruto = (Math.round(varLuasSheetBruto * 100000) / 100000).toFixed(5);

//var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * (varPanjangSheet + 10) / 1000000;
var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * varPanjangSheetBruto / 1000000;
varLuasSheetBrutoLk = (Math.round(varLuasSheetBrutoLk * 100000) / 100000).toFixed(5);

app.setVar('varLuasSheet', varLuasSheet);
app.setVar('varLuasSheetBruto', varLuasSheetBruto);
app.setVar('varLuasSheetBrutoLk', varLuasSheetBrutoLk);
//--- CARI LUAS SHEET ------------------------------------------------------------------------------


//--- CARI GRAMATURE --------------------------------------------------------------------------------
var varGsm1 = 0;
var varGsm2 = 0;
var varGsm3 = 0;
var varGsm4 = 0;
var varGsm5 = 0;
var varTotalGramatur = 0;

if(varFlute === 'A'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'B'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'C'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'E'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'AB'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'BC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'EC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

varTotalGramatur = (Math.round(varTotalGramatur * 100000) / 100000).toFixed(5)

app.setVar('varTotalGramatur', varTotalGramatur);
//--- CARI GRAMATURE --------------------------------------------------------------------------------


//--- CARI HARGA WAX --------------------------------------------------------------------------------
var varHarga = app.CariHargaWax(views.vwCalculatorDC.selWax.value);

var varHargaWax = Math.round(varLuasSheetBrutoLk * varHarga);

app.setVar('varHargaWax', varHargaWax);
//--- CARI HARGA WAX --------------------------------------------------------------------------------


//--- CARI QTY CORR ---------------------------------------------------------------------------------
var varQty = parseInt(views.vwCalculatorDC.inQty.value);
var varPersen = parseInt(views.vwCalculatorDC.inToleransi.value) / 100;
var varQtyCorr = 0;

varQtyCorr = Math.round((varQty + (varQty * varPersen)) / varOut1);

app.setVar('varQtyCorr', varQtyCorr);
//--- CARI QTY CORR ---------------------------------------------------------------------------------


//--- CARI RM --------------------------------------------------------------------------------------
var varRM = 0;

if(varDoubleJoint === 0){
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000));}
else{
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000) * 2);}

app.setVar('varRM', varRM);
//--- CARI RM --------------------------------------------------------------------------------------


//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------
var varHrgKts1 = 0;
var varHrgKts2 = 0;
var varHrgKts3 = 0;
var varHrgKts4 = 0;
var varHrgKts5 = 0;

var varHrgCop1 = 0;
var varHrgCop2 = 0;
var varHrgCop3 = 0;
var varHrgCop4 = 0;
var varHrgCop5 = 0;
var varTotalHargaKertas = 0;


if(varFlute === 'A'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'B'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'C'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'E'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'AB'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'BC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'EC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

var varCop = Math.round(varTotalHargaKertas / varTotalGramatur);
var varCopOk = Math.round(varCop + parseInt(views.vwCalculatorDC.inOngkosKerja.value));

app.setVar('varCop', varCop);
app.setVar('varCopOk', varCopOk);
//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------


//--- CARI BERAT BOX --------------------------------------------------------------------------------
var varBeratNeto = 0;
var varBeratBruto = 0;
var varBeratBrutoLk = 0;

if(varDoubleJoint == 0){
    varBeratNeto = varLuasSheet * varTotalGramatur;
    varBeratNeto = (Math.round(varBeratNeto * 100000) / 100000).toFixed(5);
    
    varBeratBruto = varLuasSheetBruto * varTotalGramatur;
    varBeratBruto = (Math.round(varBeratBruto * 100000) / 100000).toFixed(5);

    varBeratBrutoLk = varLuasSheetBrutoLk * varTotalGramatur;
    varBeratBrutoLk = (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5);}
else{
    varBeratNeto = (varLuasSheet * varTotalGramatur) * 2;
    varBeratBrutoLk = (varLuasSheetBrutoLk * varTotalGramatur) * 2;}

//app.setVar('varBeratNeto', (Math.round(varBeratNeto * 100000) / 100000).toFixed(5));
//app.setVar('varBeratBrutoLk', (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5));
app.setVar('varBeratNeto', varBeratNeto);
app.setVar('varBeratBruto', varBeratBruto);
app.setVar('varBeratBrutoLk', varBeratBrutoLk);
//--- CARI BERAT BOX --------------------------------------------------------------------------------

//--- CARI BERAT DIBAGI DC --------------------------------------------------------------------------
var varBagiDC = parseInt(views.vwCalculatorDC.inBagiDC.value);

if(varBagiDC > 0){
    varBeratNeto = varBeratNeto / varBagiDC;
    varBeratBrutoLk = varBeratBrutoLk / varBagiDC;

    app.setVar('varBeratNeto', varBeratNeto);
    //app.setVar('varBeratBruto', varBeratBruto);
    app.setVar('varBeratBrutoLk', varBeratBrutoLk);
}
//--- CARI BERAT DIBAGI DC --------------------------------------------------------------------------


//--- CARI HARGA BOX --------------------------------------------------------------------------------
var varHargaBox = varCopOk * varBeratBrutoLk;

if(views.vwCalculatorDC.chkIncludePPN.value === false){
    varHargaBox = Math.round(varHargaBox + varHargaWax);}
else{
    varHargaBox = Math.round((varHargaBox + varHargaWax) * 1.1);}

app.setVar('varHargaBox', varHargaBox);
//--- CARI HARGA BOX --------------------------------------------------------------------------------


//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------
var varHargaInput = parseInt(views.vwCalculatorDC.inHargaBox.value);
var varHargaPerKg = Math.round(varHargaInput / varBeratBrutoLk);
var varHasilOngkosKerja = varHargaPerKg - varCop;

app.setVar('varHargaPerKg', varHargaPerKg);
app.setVar('varHasilOngkosKerja', varHasilOngkosKerja);
//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------




//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
app.ProsesHasilDC();
//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------

    },

    ProsesHasilDC: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varResult;

varResult = 'DC';
varResult += '\n============================';
varResult += '\nTipe = ' + app.store.varTipe;
varResult += '\nFluting = ' + app.store.varFlute;
varResult += '\nUkuran = ' + app.store.varPanjang + ' mm  X  ' + app.store.varLebar + ' mm';
varResult += '\nKwalitas = ' + app.store.varKwAll;

varResult += '\n============================';
varResult += '\nUkuran sheet :'
varResult += '\nNeto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheet + ' mm  =  ' + app.store.varLuasSheet + ' m2';
varResult += '\nBruto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheetBruto + ' mm  =  ' + app.store.varLuasSheetBruto + ' m2';

varResult += '\n--------------------------------';
varResult += '\nGramatur = ' + app.store.varTotalGramatur + ' grm/m2';
/*
if(app.store.varDoubleJoint === 0){
     varResult += '\nDouble Join = Tidak';}
else{
     varResult += '\nDouble Join = Ya';}
*/
varResult += '\n--------------------------------';
varResult += '\nLuas sheet :';
varResult += '\nLuas Neto = ' + app.store.varLuasSheet + ' m2';
varResult += '\nLuas Bruto = ' + app.store.varLuasSheetBrutoLk + ' m2';

varResult += '\n--------------------------------';
varResult += '\nBerat Sheet :';
varResult += '\nBerat Neto = ' + app.store.varBeratNeto + ' kg';
varResult += '\nBerat Bruto = ' + app.store.varBeratBrutoLk + ' kg';

varResult += '\n--------------------------------';
varResult += '\nLebar Kertas & Out :';
if(app.store.varLk1 > 0) {varResult += '\nLebar Kertas 1 = ' + app.store.varLk1 + ' cm, Out = ' + app.store.varOut1}
if(app.store.varLk2 > 0) {varResult += '\nLebar Kertas 2 = ' + app.store.varLk2 + ' cm, Out = ' + app.store.varOut2}
if(app.store.varLk3 > 0) {varResult += '\nLebar Kertas 3 = ' + app.store.varLk3 + ' cm, Out = ' + app.store.varOut3}
if(app.store.varLk4 > 0) {varResult += '\nLebar Kertas 4 = ' + app.store.varLk4 + ' cm, Out = ' + app.store.varOut4}
if(app.store.varLk5 > 0) {varResult += '\nLebar Kertas 5 = ' + app.store.varLk5 + ' cm, Out = ' + app.store.varOut5}
if(app.store.varLk6 > 0) {varResult += '\nLebar Kertas 6 = ' + app.store.varLk6 + ' cm, Out = ' + app.store.varOut6}
if(app.store.varLk7 > 0) {varResult += '\nLebar Kertas 7 = ' + app.store.varLk7 + ' cm, Out = ' + app.store.varOut7}

varResult += '\n--------------------------------';
//varResult += '\nStitch = ' + app.store.varStitch;
varResult += '\nHarga Wax = Rp. ' + app.store.varHargaWax + ',-';
varResult += '\nQty Corr = ' + app.store.varQtyCorr + ' Cop';
varResult += '\nRM = ' + app.store.varRM + ' m';

varResult += '\n--------------------------------';
varResult += '\nCOP = Rp. ' + app.store.varCop + ',-';
varResult += '\nCOP OK = Rp. ' + app.store.varCopOk + ',-';
varResult += '\nHarga Box = Rp. ' + app.store.varHargaBox + ',-';

varResult += '\n--------------------------------';
varResult += '\nHarga Per Kg = Rp. ' + app.store.varHargaPerKg + ',-';
varResult += '\nHasil Ongkos Kerja = Rp. ' + app.store.varHasilOngkosKerja + ',-';
varResult += '\n';


app.setVar('varResult', varResult);
    },

    HitungLayer: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
//app.setVar('varTipe', views.vwCalculatorLayer.selTipe.value);
app.setVar('varTipe', 'Layer');

var varFlute = views.vwCalculatorLayer.selFlute.value;
app.setVar('varFlute', varFlute);

var varPanjang = parseInt(views.vwCalculatorLayer.inPanjang.value);
var varLebar = parseInt(views.vwCalculatorLayer.inLebar.value);
//var varTinggi = parseInt(views.vwCalculatorLayer.inTinggi.value);

app.setVar('varPanjang', varPanjang);
app.setVar('varLebar', varLebar);
app.setVar('varTinggi', 0);


//--- CARI KWALITAS ---------------------------------------------------------------------------------
var varKw1 = views.vwCalculatorLayer.selKw1.value;
var varKw2 = views.vwCalculatorLayer.selKw2.value;
var varKw3 = views.vwCalculatorLayer.selKw3.value;
var varKw4 = views.vwCalculatorLayer.selKw4.value;
var varKw5 = views.vwCalculatorLayer.selKw5.value;

app.setVar('varKw1', varKw1);
app.setVar('varKw2', varKw2);
app.setVar('varKw3', varKw3);
app.setVar('varKw4', varKw4);
app.setVar('varKw5', varKw5);

var varKwAll = '';

if(varKw1 != null && varKw1 != '-'){varKwAll = varKw1;}
if(varKw2 != null && varKw2 != '-'){varKwAll += ' / ' + varKw2;}
if(varKw3 != null && varKw3 != '-'){varKwAll += ' / ' + varKw3;}
if(varKw4 != null && varKw4 != '-'){varKwAll += ' / ' + varKw4;}
if(varKw5 != null && varKw5 != '-'){varKwAll += ' / ' + varKw5;}

app.setVar('varKwAll', varKwAll);
//--- CARI KWALITAS --------------------------------------------------------------------------------


//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------
var varPanjangSheet = varPanjang;
var varPanjangSheetBruto = varPanjangSheet + 10;
var varLebarSheet = varLebar;

app.setVar('varPanjangSheet', varPanjangSheet);
app.setVar('varPanjangSheetBruto', varPanjangSheetBruto);
app.setVar('varLebarSheet', varLebarSheet);
//--- CARI PANJANG & LEBAR SHEET -------------------------------------------------------------------


//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------
var varDoubleJoint = 0;
app.setVar('varDoubleJoint', 0);    //NON DOUBLE JOIN

if(varPanjangSheet >= 2800)
{
     varDoubleJoint = 1;
     app.setVar('varDoubleJoint', 1);     //DOUBLE JOIN
/*
     if(varFlute == 'A' || varFlute == 'C'){
          varPanjangSheet = 35 + (varPanjang + 4) + (varLebar + 1);}
     else if(varFlute == 'B' || varFlute == 'E'){
          varPanjangSheet = 30 + (varPanjang + 3) + varLebar;}
     else{    //ABF/BCF/ECF
          varPanjangSheet = 40 + (varPanjang + 7) + (varLebar + 4);}*/
}

//app.setVar('varPanjangSheet', varPanjangSheet);
//app.setVar('varDoubleJoint', varDoubleJoint);
//--- CARI DOUBLE JOIN -----------------------------------------------------------------------------


//--- CARI HITUNGAN SHEET -----------------------------------------------------------------------------
var varP = varPanjangSheet;
var varL = varLebarSheet;

app.setVar('varP', varP);
app.setVar('varL', varL);
//--- CARI HITUNGAN BOX -----------------------------------------------------------------------------


//--- CARI LK & OUT --------------------------------------------------------------------------------
var varOut = 7;
var varHasilLebar = (varLebarSheet * varOut) + 20;
var varLebarKertas = 0;

var varLk1 = 0;
var varLk2 = 0;
var varLk3 = 0;
var varLk4 = 0;
var varLk5 = 0;
var varLk6 = 0;
var varLk7 = 0;

var varOut1 = 0;
var varOut2 = 0;
var varOut3 = 0;
var varOut4 = 0;
var varOut5 = 0;
var varOut6 = 0;
var varOut7 = 0;

do
{
    if(varHasilLebar <= 2500)
    {
        varLebarKertas = app.CariLebarKertas(varHasilLebar);

        if(varLk1 === 0){varLk1 = varLebarKertas; varOut1 = varOut}
        else if(varLk2 === 0){varLk2 = varLebarKertas; varOut2 = varOut}
        else if(varLk3 === 0){varLk3 = varLebarKertas; varOut3 = varOut}
        else if(varLk4 === 0){varLk4 = varLebarKertas; varOut4 = varOut}
        else if(varLk5 === 0){varLk5 = varLebarKertas; varOut5 = varOut}
        else if(varLk6 === 0){varLk6 = varLebarKertas; varOut6 = varOut}
        else if(varLk7 === 0){varLk7 = varLebarKertas; varOut7 = varOut}

        if(varLk7 > 0){break};
    }

    varOut -= 1
    varHasilLebar = (varLebarSheet * varOut) + 20
}
while (varHasilLebar >= 900 && varOut > 0);

app.setVar('varLk1', varLk1); app.setVar('varOut1', varOut1);
app.setVar('varLk2', varLk2); app.setVar('varOut2', varOut2);
app.setVar('varLk3', varLk3); app.setVar('varOut3', varOut3);
app.setVar('varLk4', varLk4); app.setVar('varOut4', varOut4);
app.setVar('varLk5', varLk5); app.setVar('varOut5', varOut5);
app.setVar('varLk6', varLk6); app.setVar('varOut6', varOut6);
app.setVar('varLk7', varLk7); app.setVar('varOut7', varOut7);
//--- CARI LK & OUT --------------------------------------------------------------------------------


//--- CARI LUAS SHEET ------------------------------------------------------------------------------
var varLuasSheet = (varPanjangSheet * varLebarSheet) / 1000000;
varLuasSheet = (Math.round(varLuasSheet * 100000) / 100000).toFixed(5);

var varLuasSheetBruto = ((varPanjangSheet + 10) * varLebarSheet) / 1000000;
varLuasSheetBruto = (Math.round(varLuasSheetBruto * 100000) / 100000).toFixed(5);

//var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * (varPanjangSheet + 10) / 1000000;
var varLuasSheetBrutoLk = ((varLk1 * 10) / varOut1) * varPanjangSheetBruto / 1000000;
varLuasSheetBrutoLk = (Math.round(varLuasSheetBrutoLk * 100000) / 100000).toFixed(5);

app.setVar('varLuasSheet', varLuasSheet);
app.setVar('varLuasSheetBruto', varLuasSheetBruto);
app.setVar('varLuasSheetBrutoLk', varLuasSheetBrutoLk);
//--- CARI LUAS SHEET ------------------------------------------------------------------------------


//--- CARI GRAMATURE --------------------------------------------------------------------------------
var varGsm1 = 0;
var varGsm2 = 0;
var varGsm3 = 0;
var varGsm4 = 0;
var varGsm5 = 0;
var varTotalGramatur = 0;

if(varFlute === 'A'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'B'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'C'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'E'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3;}

else if(varFlute === 'AB'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.6;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'BC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.36;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

else if(varFlute === 'EC'){
    varGsm1 = parseInt(app.subStr(varKw1, 1, 4)) / 1000;
    varGsm2 = parseInt(app.subStr(varKw2, 1, 4)) / 1000 * 1.26;
    varGsm3 = parseInt(app.subStr(varKw3, 1, 4)) / 1000;
    varGsm4 = parseInt(app.subStr(varKw4, 1, 4)) / 1000 * 1.46;
    varGsm5 = parseInt(app.subStr(varKw5, 1, 4)) / 1000;
    varTotalGramatur = varGsm1 + varGsm2 + varGsm3 + varGsm4 + varGsm5;}

varTotalGramatur = (Math.round(varTotalGramatur * 100000) / 100000).toFixed(5)

app.setVar('varTotalGramatur', varTotalGramatur);
//--- CARI GRAMATURE --------------------------------------------------------------------------------


//--- CARI HARGA WAX --------------------------------------------------------------------------------
var varHarga = app.CariHargaWax(views.vwCalculatorLayer.selWax.value);

var varHargaWax = Math.round(varLuasSheetBrutoLk * varHarga);

app.setVar('varHargaWax', varHargaWax);
//--- CARI HARGA WAX --------------------------------------------------------------------------------


//--- CARI QTY CORR ---------------------------------------------------------------------------------
var varQty = parseInt(views.vwCalculatorLayer.inQty.value);
var varPersen = parseInt(views.vwCalculatorLayer.inToleransi.value) / 100;
var varQtyCorr = 0;

varQtyCorr = Math.round((varQty + (varQty * varPersen)) / varOut1);

app.setVar('varQtyCorr', varQtyCorr);
//--- CARI QTY CORR ---------------------------------------------------------------------------------


//--- CARI RM --------------------------------------------------------------------------------------
var varRM = 0;

if(varDoubleJoint === 0){
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000));}
else{
    varRM = Math.round(varQtyCorr * ((varPanjangSheet + 10) / 1000) * 2);}

app.setVar('varRM', varRM);
//--- CARI RM --------------------------------------------------------------------------------------


//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------
var varHrgKts1 = 0;
var varHrgKts2 = 0;
var varHrgKts3 = 0;
var varHrgKts4 = 0;
var varHrgKts5 = 0;

var varHrgCop1 = 0;
var varHrgCop2 = 0;
var varHrgCop3 = 0;
var varHrgCop4 = 0;
var varHrgCop5 = 0;
var varTotalHargaKertas = 0;


if(varFlute === 'A'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'B'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'C'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw4);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'E'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3;}

else if(varFlute === 'AB'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'BC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

else if(varFlute === 'EC'){
    varHrgKts1 = app.CariHargaKertas(varKw1);
    varHrgKts2 = app.CariHargaKertas(varKw2);
    varHrgKts3 = app.CariHargaKertas(varKw3);
    varHrgKts4 = app.CariHargaKertas(varKw4);
    varHrgKts5 = app.CariHargaKertas(varKw5);

    varHrgCop1 = varHrgKts1 * varGsm1;
    varHrgCop2 = varHrgKts2 * varGsm2;
    varHrgCop3 = varHrgKts3 * varGsm3;
    varHrgCop4 = varHrgKts4 * varGsm4;
    varHrgCop5 = varHrgKts5 * varGsm5;
    varTotalHargaKertas = varHrgCop1 + varHrgCop2 + varHrgCop3 + varHrgCop4 + varHrgCop5;}

var varCop = Math.round(varTotalHargaKertas / varTotalGramatur);
var varCopOk = Math.round(varCop + parseInt(views.vwCalculatorLayer.inOngkosKerja.value));

app.setVar('varCop', varCop);
app.setVar('varCopOk', varCopOk);
//--- CARI COP & TOTAL HARGA KERTAS -----------------------------------------------------------------


//--- CARI BERAT BOX --------------------------------------------------------------------------------
var varBeratNeto = 0;
var varBeratBruto = 0;
var varBeratBrutoLk = 0;

if(varDoubleJoint == 0){
    varBeratNeto = varLuasSheet * varTotalGramatur;
    varBeratNeto = (Math.round(varBeratNeto * 100000) / 100000).toFixed(5);

    varBeratBruto = varLuasSheetBruto * varTotalGramatur;
    varBeratBruto = (Math.round(varBeratBruto * 100000) / 100000).toFixed(5);

    varBeratBrutoLk = varLuasSheetBrutoLk * varTotalGramatur;
    varBeratBrutoLk = (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5);}
else{
    varBeratNeto = (varLuasSheet * varTotalGramatur) * 2;
    varBeratBrutoLk = (varLuasSheetBrutoLk * varTotalGramatur) * 2;}

//app.setVar('varBeratNeto', (Math.round(varBeratNeto * 100000) / 100000).toFixed(5));
//app.setVar('varBeratBrutoLk', (Math.round(varBeratBrutoLk * 100000) / 100000).toFixed(5));
app.setVar('varBeratNeto', varBeratNeto);
app.setVar('varBeratBruto', varBeratBruto);
app.setVar('varBeratBrutoLk', varBeratBrutoLk);
//--- CARI BERAT BOX --------------------------------------------------------------------------------

//--- CARI BERAT PERLENGKAPAN -----------------------------------------------------------------------
var varQtyPerlengkapan = parseInt(views.vwCalculatorLayer.inQtyPerlengkapan.value);

if(varQtyPerlengkapan > 0){
    varBeratNeto = varBeratNeto * varQtyPerlengkapan;
    varBeratBrutoLk = varBeratBrutoLk * varQtyPerlengkapan;

    app.setVar('varBeratNeto', varBeratNeto);
    //app.setVar('varBeratBruto', varBeratBruto);
    app.setVar('varBeratBrutoLk', varBeratBrutoLk);
}
//--- CARI BERAT PERLENGKAPAN -----------------------------------------------------------------------


//--- CARI HARGA BOX --------------------------------------------------------------------------------
var varHargaPerlengkapan = varCopOk * varBeratBrutoLk;

if(views.vwCalculatorLayer.chkIncludePPN.value === false){
    varHargaPerlengkapan = Math.round(varHargaPerlengkapan + varHargaWax);}
else{
    varHargaPerlengkapan = Math.round((varHargaPerlengkapan + varHargaWax) * 1.1);}

app.setVar('varHargaPerlengkapan', varHargaPerlengkapan);
//--- CARI HARGA BOX --------------------------------------------------------------------------------


//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------
var varHargaInput = parseInt(views.vwCalculatorLayer.inHargaLayer.value);
var varHargaPerKg = Math.round(varHargaInput / varBeratBrutoLk);
var varHasilOngkosKerja = varHargaPerKg - varCop;

app.setVar('varHargaPerKg', varHargaPerKg);
app.setVar('varHasilOngkosKerja', varHasilOngkosKerja);
//--- CARI HASIL ONGKOS KERJA -----------------------------------------------------------------------




//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------
app.ProsesHasilLayer();
//--- PROSES HASIL HITUNG ---------------------------------------------------------------------------

    },

    ProsesHasilLayer: function () {
      var
        view = this._getCurrentView(),
        views = this._getLoadedViews(),
        frames = this._getLoadedFrames(),
        dialogs = this._getLoadedDialogs();
var varResult;

varResult = 'LAYER';
varResult += '\n============================';
varResult += '\nTipe = ' + app.store.varTipe;
varResult += '\nFluting = ' + app.store.varFlute;
varResult += '\nUkuran = ' + app.store.varPanjang + ' mm  X  ' + app.store.varLebar + ' mm';
varResult += '\nKwalitas = ' + app.store.varKwAll;

varResult += '\n============================';
varResult += '\nUkuran sheet :'
varResult += '\nNeto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheet + ' mm  =  ' + app.store.varLuasSheet + ' m2';
varResult += '\nBruto = ' + app.store.varLebarSheet + ' mm  X  ' + app.store.varPanjangSheetBruto + ' mm  =  ' + app.store.varLuasSheetBruto + ' m2';

varResult += '\n--------------------------------';
varResult += '\nGramatur = ' + app.store.varTotalGramatur + ' grm/m2';
/*
if(app.store.varDoubleJoint === 0){
     varResult += '\nDouble Join = Tidak';}
else{
     varResult += '\nDouble Join = Ya';}
*/
varResult += '\n--------------------------------';
varResult += '\nLuas sheet :';
varResult += '\nLuas Neto = ' + app.store.varLuasSheet + ' m2';
varResult += '\nLuas Bruto = ' + app.store.varLuasSheetBrutoLk + ' m2';

varResult += '\n--------------------------------';
varResult += '\nBerat Sheet :';
varResult += '\nBerat Neto = ' + app.store.varBeratNeto + ' kg';
varResult += '\nBerat Bruto = ' + app.store.varBeratBrutoLk + ' kg';

varResult += '\n--------------------------------';
varResult += '\nLebar Kertas & Out :';
if(app.store.varLk1 > 0) {varResult += '\nLebar Kertas 1 = ' + app.store.varLk1 + ' cm, Out = ' + app.store.varOut1}
if(app.store.varLk2 > 0) {varResult += '\nLebar Kertas 2 = ' + app.store.varLk2 + ' cm, Out = ' + app.store.varOut2}
if(app.store.varLk3 > 0) {varResult += '\nLebar Kertas 3 = ' + app.store.varLk3 + ' cm, Out = ' + app.store.varOut3}
if(app.store.varLk4 > 0) {varResult += '\nLebar Kertas 4 = ' + app.store.varLk4 + ' cm, Out = ' + app.store.varOut4}
if(app.store.varLk5 > 0) {varResult += '\nLebar Kertas 5 = ' + app.store.varLk5 + ' cm, Out = ' + app.store.varOut5}
if(app.store.varLk6 > 0) {varResult += '\nLebar Kertas 6 = ' + app.store.varLk6 + ' cm, Out = ' + app.store.varOut6}
if(app.store.varLk7 > 0) {varResult += '\nLebar Kertas 7 = ' + app.store.varLk7 + ' cm, Out = ' + app.store.varOut7}

varResult += '\n--------------------------------';
//varResult += '\nStitch = ' + app.store.varStitch;
varResult += '\nHarga Wax = Rp. ' + app.store.varHargaWax + ',-';
varResult += '\nQty Corr = ' + app.store.varQtyCorr + ' Cop';
varResult += '\nRM = ' + app.store.varRM + ' m';

varResult += '\n--------------------------------';
varResult += '\nCOP = Rp. ' + app.store.varCop + ',-';
varResult += '\nCOP OK = Rp. ' + app.store.varCopOk + ',-';
varResult += '\nHarga Perlengkapan = Rp. ' + app.store.varHargaPerlengkapan + ',-';

varResult += '\n--------------------------------';
varResult += '\nHarga Per Kg = Rp. ' + app.store.varHargaPerKg + ',-';
varResult += '\nHasil Ongkos Kerja = Rp. ' + app.store.varHasilOngkosKerja + ',-';
varResult += '\n';


app.setVar('varResult', varResult);
    },

	
    // Internal / Private app methods

    _appEventOnResize: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },
	
    _appEventOnMessage: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },		
	
    _appEventOnContextMenu: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },	

    _appEventOnColorSchemeChange: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnOnline: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnOffline: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnDomReady: function () {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = null;
      
    },

    _appEventOnBatteryStatus: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = null;
      self.cordova.battery.level = event.level;
      self.cordova.battery.isPlugged = event.isPlugged;
      
    },

    _appEventOnBatteryLow: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = null;
      self.cordova.battery.level = event.level;
      self.cordova.battery.isPlugged = event.isPlugged;
      
    },

    _appEventOnBatteryCritical: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = null;
      self.cordova.battery.level = event.level;
      self.cordova.battery.isPlugged = event.isPlugged;
      
    },

    _appEventOnDeviceReady: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;

      window.addEventListener('online', self._appEventOnOnline);
      window.addEventListener('offline', self._appEventOnOffline);
      window.addEventListener('batterylow', self._appEventOnBatteryLow);
      window.addEventListener('batterystatus', self._appEventOnBatteryStatus);
      window.addEventListener('batterycritical', self._appEventOnBatteryCritical);
      window.addEventListener('orientationchange', self._appEventOnOrientationChange);
      document.addEventListener('pause', self._appEventOnPause);
      document.addEventListener('resume', self._appEventOnResume);
       
       
       
      
    },

    _appEventOnPause: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnResume: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnBackButton: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnOrientationChange: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnVolumeUpButton: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnVolumeDownButton: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnClick: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnDblClick: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventSwipeRight: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventSwipeLeft: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnKeyUp: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnKeyDown: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnMouseUp: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnMouseDown: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnMouseMove: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = event;
      
    },

    _appEventOnChromeRuntimeMessage: function (message) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = null;
      
    },

    _appEventOnRenderError: function (error, vm, info) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = null;
      self.error = {"message": error, "vm": vm, "info": info};

      window.console.error(self.error.message, self.error.info);

      self.error = null;
    },

    _appEventOnJavascriptError: function (errorMsg, url, lineNumber) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = null;
      self.error = {"message": errorMsg, "url": url, "lineNumber": lineNumber};

      window.console.error(self.error.message, self.error.url, self.error.lineNumber);

      self.error = null;
    },

    _appEventViewChange: function (to, from) {
	  if (to.name === from.name) {
	    return;	  
	  }	
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
      self.event = {
        "nextViewName": to.name,
        "prevViewName": from.name
      };
      
    },

    _appEventOnSidebarItemClick: function (event, item, index, subindex) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
	  self.event = event;
      self.sidebar.item = item;
	  self.sidebar.item.index = index;
	  self.sidebar.item.subindex = subindex;
      app.hideSidebar();

//window.app.showAlert('You press the app sidebar item with index: ' + app.sidebar.item.index);
//BersihkanInputan
if(app.sidebar.item.index === 0){
     app.BersihkanInputan();}

//Refresh
else if(app.sidebar.item.index === 1){
     if(app.store.varOpenBy === 0){
          //location.reload(true);
          //window.location.reload();
          location.reload(true);}
     else{
          Website2APK.refreshPage();}
}

//PRINT
else if(app.sidebar.item.index === 2){
     if(app.store.varOpenBy === 0){
          window.print();}
     else{
          Website2APK.printPage();}
}

//SHARE
else if(app.sidebar.item.index === 3){
     if(app.store.varOpenBy === 0){
          const shareData = {title: 'Cetak Halaman', text: 'Cetak Halaman', url: "'" + window.location.href + "'"};
          //const shareData = {title: 'Cetak', text: 'Cetak halaman', url: 'https://developer.mozilla.org'};
          navigator.share(shareData);}
     else{
          Website2APK.shareIntent();}
}

//ABOUT
else if(app.sidebar.item.index === 4){
     if(app.store.varOpenBy === 0){
          app.showAlert(app.name + '\nv' + app.version,'About',app.kind.info);}
     else{
          var verName = Website2APK.getAppVersionName();
          var verCode = Website2APK.getAppVersionCode();
          //var pkgname = Website2APK.getAppPackageName();
	        alert('version ' + verName + '(' + verCode + ')');}
}

//EXIT
else if(app.sidebar.item.index === 5){
     if(app.store.varOpenBy === 0){
          window.close();}
     else{
          Website2APK.exitApp();}
}

/*else if(app.sidebar.item.index === 1)
{
   window.app.showAlert('You press the app sidebar item with index: ' + app.sidebar.item.index);
   window.close();
}*/
    },		
	
    _appEventOnSidebarHeaderClick: function (event) {
      var
        self = this,
        view = app._getCurrentView(),
        views = app._getLoadedViews(),
        frames = app._getLoadedFrames(),
        dialogs = app._getLoadedDialogs();
	  self.event = event;	
      
    },	

    _setupAppEvents: function () {
      this._setupAppErrorsEvents();
      this._setupAppWindowEvents();
      this._setupAppDocumentEvents();
      this._setupAppHammerEvents();
      this._setupAppDeviceEvents();
      this._setupAppRouterEvents();
      this._setupAppChromeEvents();
    },

    _setupAppErrorsEvents: function () {
      Vue.config.errorHandler = this._appEventOnRenderError;
      window.addEventListener('error', this._appEventOnJavascriptError);
    },

    _setupAppWindowEvents: function () {
      window.addEventListener('resize', this._appEventOnResize);
      window.addEventListener('message', this._appEventOnMessage);
      window.addEventListener('contextmenu', this._appEventOnContextMenu);	
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', this._appEventOnColorSchemeChange);	  
    },

    _setupAppDocumentEvents: function () {
      var self = this;
      $(self._appEventOnDomReady);  
      document.addEventListener('click', this._appEventOnClick);
      document.addEventListener('dblclick', this._appEventOnDblClick);
      document.addEventListener('keyup', this._appEventOnKeyUp);
      document.addEventListener('keydown', this._appEventOnKeyDown);
      document.addEventListener('mouseup', this._appEventOnMouseUp);
      document.addEventListener('mousedown', this._appEventOnMouseDown);
      document.addEventListener('mousemove', this._appEventOnMouseMove);
    },

    _setupAppHammerEvents: function () {
      var
        ha = new Hammer(document.body);
	  ha.get('swipe').set({direction: Hammer.DIRECTION_HORIZONTAL});	
      ha.on('swiperight', this._appEventSwipeRight);
      ha.on('swipeleft', this._appEventSwipeLeft);
    },

    _setupAppDeviceEvents: function () {
      document.addEventListener('deviceready', this._appEventOnDeviceReady);
    },

    _setupAppRouterEvents: function () {
      var
              self = this;
      this.$router.beforeEach(function (to, from, next) {
        next(self._appEventViewChange(to, from));
      });
    },

    _setupAppChromeEvents: function () {
      if (window.chrome && chrome.runtime && chrome.runtime.onMessage) {
        chrome.runtime.onMessage.addListener(
         this._appEventOnChromeRuntimeMessage);
      }
    },

    _getControlByName: function (parent, name) {
      for (var i in parent.$children) {
        if (parent.$children[i].name === '') {
          continue;
        }
        if (name === parent.$children[i].name) {
          return parent.$children[i];
        }
        if (parent.$children[i].$children.length > 0) {
          var
            result = this._getControlByName(parent.$children[i], name);
          if (result && result.name && result.name === name) {
            return result;
          }
        }
      }
    },

    _getCurrentViewControlByName: function (name) {
      return this._getControlByName(this._getCurrentView(), name);
    },

    _getCurrentView: function () {
      if (this.internal.activeDialog !== null) {
        return this.internal.activeDialog;
      }

      for (var i in this.$children) {
        if (this.$route.name === this.$children[i].name) {
          return this.$children[i];
        }
      }
      return null;
    },

    _getLoadedFrames: function () {
      return window.appFrames;
    },

    _getLoadedViews: function () {
      var
        result = [];
      for (var i in this.$children) {
        result[this.$children[i].name] = this.$children[i];
      }
      return result;
    },

    _getLoadedDialogs: function () {
      var
        result = [];
      for (var i in this.internal.dialogs.$children) {
        if (this.internal.dabdialogs.indexOf(this.internal.dialogs.$children[i].$el.id) !== -1) {
          continue;
        }
        result[this.internal.dialogs.$children[i].name] = this.internal.dialogs.$children[i];
      }
      return result;
    },

    _getActiveDialog: function () {
      this.internal.activeDialog = null;
      var
        activeModals = $($('.modal.show').get().reverse());
      if (activeModals.length > 0) {
        for (var i = 0; i < this.internal.dialogs.$children.length; i++) {
          if (this.internal.dabdialogs.indexOf(this.internal.dialogs.$children[i].$el.id) !== -1) {
            continue;
          }
          if (this.internal.dialogs.$children[i].$el.id === $($('.modal.show').get().reverse())[0].id) {
            this.internal.activeDialog = this.internal.dialogs.$children[i];
            break;
          }
        }
      }
      return this.internal.activeDialog;
    },

    _getToastsComponent: function () {
      for (var i in app.internal.dialogs.$children) {
        if (app.internal.dialogs.$children[i].$el.id === 'dab-toasts-wrapper') {
          return app.internal.dialogs.$children[i];
        }
      }
      return null;
    },

    _transformHttpRequest: function (http) {
      if (http.contentType === 'application/json') {
        return JSON.stringify(http.data);
      } else if (http.contentType === 'application/x-www-form-urlencoded') {
        var
          result = [];
        for (var key in http.data) {
          result.push(encodeURIComponent(key) + '=' + encodeURIComponent(http.data[key]));
        }
        return result.join('&');
      } else if (http.contentType === false ||
       http.contentType === 'multipart/form-data') {
        var
          result = new FormData();
        for (var key in http.data) {
          result.append(key, http.data[key]);
        }
        return result;
      } else {
        return http.data;
      }
    },

    _translateFrames: function () {
      for (var frame in window.appFrames) {
        for (var control in window.appFrames[frame]) {
          for (var property in window.appFrames[frame][control]) {
            var
              origProp = property + '_default';
            if (this.language === this.internal.defaultLanguage) {
              if (window.appFrames[frame][control][origProp] !== undefined) {
                window.appFrames[frame][control][property] =
                 window.appFrames[frame][control][origProp];
              }
              continue;
            }
            if (window.appLangs[this.language] && window.appLangs[this.language]['frames'] &&
             window.appLangs[this.language]['frames'][frame] && window.appLangs[this.language]['frames'][frame][control] &&
              window.appLangs[this.language]['frames'][frame][control][property]) {
			   if (window.appFrames[frame][control][origProp] === undefined) { 	  
                 window.appFrames[frame][control][origProp] =
                  window.appFrames[frame][control][property];
			   }
               window.appFrames[frame][control][property] =
                window.appLangs[this.language]['frames'][frame][control][property];
            }
          }
        }
      }
    },
	
	_translateSidebar: function () {
      if (window.appLangs[this.language] && window.appLangs[this.language].sidebar) {
		if (window.appLangs[this.language].sidebar['header'] !== undefined) {
          this.sidebar.header = window.appLangs[this.language].sidebar.header;
		}		
		if (window.appLangs[this.language].sidebar['imageUrl'] !== undefined) {
          this.sidebar.imageUrl = window.appLangs[this.language].sidebar.imageUrl;
		}		
		if (window.appLangs[this.language].sidebar['items'] !== undefined) {
          this.sidebar.items = window.appLangs[this.language].sidebar.items;
		}		
      }	  	  		
	},

    _translateView: function () {
	  var
	    view = this._getCurrentView();
      this._translateFrames();
      this._translateSidebar(); 
      for (var control in view) {
        for (var property in view[control]) {
          var
            origProp = property + '_default';
          if (this.language === this.internal.defaultLanguage) {
            if (view[control][origProp] !== undefined) {
              view[control][property] = view[control][origProp];
            }
            continue;
          }
          if (window.appLangs[this.language] && window.appLangs[this.language]['views'] &&
           window.appLangs[this.language]['views'][view.name] && window.appLangs[this.language]['views'][view.name][control] &&
            window.appLangs[this.language]['views'][view.name][control][property]) {
             if (view[control][origProp] === undefined) {
			   view[control][origProp] = view[control][property];
			 }
             view[control][property] = window.appLangs[this.language]['views'][view.name][control][property];
          }
        }
      }
    },

    _setViewEvents: function (view) {
      if (view._with_event_listeners) {
        return true;
      }
      var
        el = document.getElementById(view.name),
        ha = new Hammer(el);
      el.addEventListener('click', view.clickHandler);
      el.addEventListener('dblclick', view.dblclickHandler);
      el.addEventListener('mouseup', view.mouseupHandler);
      el.addEventListener('mousedown', view.mousedownHandler);
      el.addEventListener('mousemove', view.mousemoveHandler);
      el.addEventListener('mouseenter', view.mouseenterHandler);
      el.addEventListener('mouseleave', view.mouseleaveHandler);
      el.addEventListener('contextmenu', view.contextmenuHandler);
	  ha.get('swipe').set({direction: Hammer.DIRECTION_HORIZONTAL});
      ha.on('swiperight', view.swipeRightHandler);
      ha.on('swipeleft', view.swipeLeftHandler);
      view._with_event_listeners = true;
    },
	
	_setupDialogs: function () {
	  this.internal.dialogs = new Vue().$mount('#dialogs');	
	},

    _setupAppHtml: function () {
      var
        html = document.getElementsByTagName('html')[0],
		body = document.getElementsByTagName('body')[0],
        title = document.getElementsByTagName('title')[0];
      title.innerText = this.name;
	  body.classList.add(this.theme);
      html.setAttribute('dir', this.textDirection);
      html.setAttribute('lang', this.language);
    },

    _setupAppVariables: function () {
	  this.query = false;
      this.navbarStyle = {dark: 'dark', light: 'light'};
      this.size = {sm: 'sm', md: 'md', lg: 'lg', xl: 'xl'};
      this.tableStyle = {none: '', dark: 'dark', light: 'light'};
	  this.align = {left: "left", center: "center", right: "right"};
      this.dropdownItem = {item: 'item', header: 'header', divider: 'divider'};
      this.dropdownDir = {up: 'dropup', down: 'dropdown', right: 'dropright'};
      this.httpMethod = {get: 'GET', post: 'POST', put: 'PUT', head: 'HEAD', "delete": 'DELETE'};
      this.navbarPos = {fixedTop: 'fixed-top', fixedBottom: 'fixed-bottom', stickyTop: 'sticky-top'};
      this.imageFit = {fill: 'fill', none: 'none', cover: 'cover', revert: 'revert', contain: 'contain', scaleDown: 'scale-down'};
      this.kind = {link: 'link', dark: 'dark', info: 'info', light: 'light', danger: 'danger', primary: 'primary', warning: 'warning', success: 'success', secondary: 'secondary'};
      this.inAnimation = {bounceIn: 'bounceIn', bounceInDown: 'bounceInDown', bounceInLeft: 'bounceInLeft', bounceInRight: 'bounceInRight', bounceInUp: 'bounceInUp', fadeIn: 'fadeIn', fadeInDown: 'fadeInDown', fadeInDownBig: 'fadeInDownBig', fadeInLeft: 'fadeInLeft', fadeInLeftBig: 'fadeInLeftBig', fadeInRight: 'fadeInRight', fadeInRightBig: 'fadeInRightBig', fadeInUp: 'fadeInUp', fadeInUpBig: 'fadeInUpBig', fadeInTopLeft: 'fadeInTopLeft', fadeInTopRight: 'fadeInTopRight', fadeInBottomLeft: 'fadeInBottomLeft', fadeInBottomRight: 'fadeInBottomRight', flipInX: 'flipInX', flipInY: 'flipInY', lightSpeedIn: 'lightSpeedIn', lightSpeedInRight: 'lightSpeedInRight', lightSpeedInLeft: 'lightSpeedInLeft', rollIn: 'rollIn', rotateIn: 'rotateIn', rotateInDownLeft: 'rotateInDownLeft', rotateInDownRight: 'rotateInDownRight', rotateInUpLeft: 'rotateInUpLeft', rotateInUpRight: 'rotateInUpRight', zoomIn: 'zoomIn', zoomInDown: 'zoomInDown', zoomInLeft: 'zoomInLeft', zoomInRight: 'zoomInRight', zoomInUp: 'zoomInUp', bounce: 'bounce', flash: 'flash', pulse: 'pulse', rubberBand: 'rubberBand', shake: 'shake', swing: 'swing', tada: 'tada', wobble: 'wobble', jello: 'jello'};
      this.outAnimation = {bounceOut: 'bounceOut', bounceOutDown: 'bounceOutDown', bounceOutLeft: 'bounceOutLeft', bounceOutRight: 'bounceOutRight', bounceOutUp: 'bounceOutUp', fadeOut: 'fadeOut', fadeOutDown: 'fadeOutDown', fadeOutDownBig: 'fadeOutDownBig', fadeOutLeft: 'fadeOutLeft', fadeOutLeftBig: 'fadeOutLeftBig', fadeOutRight: 'fadeOutRight', fadeOutRightBig: 'fadeOutRightBig', fadeOutUp: 'fadeOutUp', fadeOutUpBig: 'fadeOutUpBig', fadeOutTopLeft: 'fadeOutTopLeft', fadeOutTopRight: 'fadeOutTopRight', fadeOutBottomRight: 'fadeOutBottomRight', fadeOutBottomLeft: 'fadeOutBottomLeft', flipOutX: 'flipOutX', flipOutY: 'flipOutY', lightSpeedOut: 'lightSpeedOut', lightSpeedOutRight: 'lightSpeedOutRight', lightSpeedOutLeft: 'lightSpeedOutLeft', rollOut: 'rollOut', rotateOut: 'rotateOut', rotateOutDownLeft: 'rotateOutDownLeft', rotateOutDownRight: 'rotateOutDownRight', rotateOutUpLeft: 'rotateOutUpLeft', rotateOutUpRight: 'rotateOutUpRight', slideOutUp: 'slideOutUp', slideOutDown: 'slideOutDown', slideOutLeft: 'slideOutLeft', slideOutRight: 'slideOutRight', zoomOut: 'zoomOut', zoomOutDown: 'zoomOutDown', zoomOutLeft: 'zoomOutLeft', zoomOutRight: 'zoomOutRight', zoomOutUp: 'zoomOutUp', backOutDown: 'backOutDown', backOutLeft: 'backOutLeft', backOutRight: 'backOutRight', backOutUp: 'backOutUp', bounce: 'bounce', flash: 'flash', pulse: 'pulse', rubberBand: 'rubberBand', shake: 'shake', swing: 'swing', tada: 'tada', wobble: 'wobble', jello: 'jello', hinge: 'hinge'};
    },
	
	_setupAppPlugins: function () {
      var
        app = this;		
      this.plugins = {};       		
	  app.plugins.decsoft =
  app.plugins.decsoft ? 
  app.plugins.decsoft : {};

app.plugins.decsoft.clipboard = {

  clipboardInstance: null,

  isSupported: function () {
    return ClipboardJS.isSupported();	  
  },

  setText: function (text, successCallback, errorCallback) {
    app.plugins.decsoft.clipboard.clipboardInstance = new ClipboardJS('*', {
      text: function(trigger) {
        return text;
      }
    });
	  
	this.clipboardInstance.on('error', function (error) {
	  if (errorCallback) {
	    errorCallback(error);	  
	  }	
	  app.plugins.decsoft.clipboard.clipboardInstance.destroy();
	});
	
	this.clipboardInstance.on('success', function () {
	  if (successCallback) {
	    successCallback();	  
	  }	
	  app.plugins.decsoft.clipboard.clipboardInstance.destroy();
	});	
  }
};


	},

    _setupCordovaPlugins: function () {
      var
        app = this;
      this.cordova = {};
      
    this.cordova.file = {

      createDir: function (rootDir, dirName, successCallback, errorCallback) {
        window.resolveLocalFileSystemURL(
          rootDir,
          function (dirEntry) {
            dirEntry.getDirectory(
              dirName, { create: true },
              successCallback,
              errorCallback
            );
          },
          errorCallback
        );		  
	  },	  

	  dirExists: function (dirPath, successCallback, errorCallback) {
        window.resolveLocalFileSystemURL(
          dirPath,
          function (dirEntry) {
            successCallback(dirEntry.isDirectory)			  
		  },
          errorCallback
        );		  
	  },
	  	  
	  removeDir: function (dirPath, successCallback, errorCallback) {
        window.resolveLocalFileSystemURL(
          dirPath,
          function (dirEntry) {
	        dirEntry.removeRecursively(
			  successCallback,
			  errorCallback
			);		  
		  },
          errorCallback
        );			  
	  },

      createFile: function (dirPath, fileName, successCallback, errorCallback) {
        window.resolveLocalFileSystemURL(
		  dirPath, 
		  function (dirEntry) {
            dirEntry.getFile(
			  fileName, { create: true }, 
			  function (fileEntry) {
                successCallback(fileEntry.toURL());  
              },
			  errorCallback
			);
          },
          errorCallback
		);
      },
	  
      fileExists: function (filePath, successCallback, errorCallback) {
        window.resolveLocalFileSystemURL(
          filePath,
          function (fileEntry) {
            successCallback(fileEntry.isFile)			  
		  },
          errorCallback
        );		
      },
	  
	  removeFile: function (dirPath, fileName, successCallback, errorCallback) {
        window.resolveLocalFileSystemURL(
		  dirPath, 
		  function (dirEntry) {
	        dirEntry.getFile(
		      fileName, 
			  { create: false }, 
			  function (fileEntry) {
                fileEntry.remove(
			      successCallback,
			      errorCallback
			    );
	          },
		      errorCallback
			);
          },
		  errorCallback
        );		
	  },
	  
      writeFile: function (dirPath, fileName, fileType, contents,
       successCallback, errorCallback) {
         window.resolveLocalFileSystemURL(dirPath, function (dirEntry) {
           dirEntry.getFile(fileName, {create: true}, function (fileEntry) {
             fileEntry.createWriter(function (fileWriter) {
               fileWriter.onerror = errorCallback;
               fileWriter.onwriteend = successCallback;
			   var blob = new Blob([contents], { type: fileType });
               fileWriter.write(blob);
             },
			 errorCallback);
           },
		   errorCallback);
         },
         errorCallback);
      },
	  	
      writeTextFile: function (dirPath, fileName, contents,
       successCallback, errorCallback) {
         window.resolveLocalFileSystemURL(dirPath, function (dirEntry) {
           dirEntry.getFile(fileName, {create: true}, function (fileEntry) {
             fileEntry.createWriter(function (fileWriter) {
               fileWriter.onerror = errorCallback;
               fileWriter.onwriteend = function () {
                 if (fileWriter.length === 0) {
                   fileWriter.write(new Blob([contents], {type: 'plain/text'}));
                 } else if ($.isFunction(successCallback)) {
                   successCallback();
                 }
               };
               fileWriter.truncate(0);
             },
			 errorCallback);
           },
		   errorCallback);
         },
         errorCallback);
      },

      appendTextFile: function (dirPath, fileName, contents,
       successCallback, errorCallback) {
         window.resolveLocalFileSystemURL(dirPath, function (dirEntry) {
           dirEntry.getFile(fileName, {create: true}, function (fileEntry) {
             fileEntry.createWriter(function (fileWriter) {
               fileWriter.seek(fileWriter.length);
               fileWriter.onwriteend = successCallback;
               fileWriter.write(new Blob([contents], {type: "plain/text"}));
             },
			 errorCallback);
           },
		   errorCallback);
         }, 
		 errorCallback);
      },
	  
      readTextFile: function (dirPath, fileName,
       successCallback, errorCallback) {
         window.resolveLocalFileSystemURL(dirPath, function (dirEntry) {
           dirEntry.getFile(fileName, {create: false}, function (fileEntry) {
             fileEntry.file(function (file) {
               var
                 reader = new FileReader();
               reader.onerror = errorCallback;
               reader.onloadend = function () {
                 if ($.isFunction(successCallback)) {
                   successCallback(this.result);
                 }
               };
               reader.readAsText(file);
             },
			 errorCallback);
           },
		   errorCallback);
         }, 
		 errorCallback);		   
      },

      getFileBlobFromFileUrl: function (fileUrl, successCallback, errorCallback) {
        window.resolveLocalFileSystemURL(fileUrl, function (fileEntry) {
          fileEntry.file(function (file) {
            var
              reader = new FileReader();
            reader.onerror = errorCallback;
            reader.onloadend = function () {
              if ($.isFunction(successCallback)) {
                successCallback(new Blob([new Uint8Array(this.result)]));
              }
            };	
            reader.readAsArrayBuffer(file);		  
          }, 
		  errorCallback);
        }, 
		errorCallback);		
	  },
	  
	  wkWebViewConvertFilePath: function (fileUrl) {
	    return window.WkWebView.convertFilePath(fileUrl);	  
	  }
    };

	

    this.cordova.media = {

      startRecord: function (filePath, successCallback, errorCallback) {
        var 
		  mediaInstance = new Media(
		    filePath,
            successCallback,
            errorCallback
		  );
        mediaInstance.startRecord();
		return mediaInstance;
      },

      stopRecord: function (mediaInstance) {
        mediaInstance.stopRecord();		  
		mediaInstance.release();
	  }	  

    };	
	

    this.cordova.inAppBrowser = {

      open: function (url, target, options) {
        return cordova.InAppBrowser.open(url, target, options);
      }
    };	

    }
  }
})
.$mount('#app');
