using System;
using System.Collections.Generic;
using System.Data;
using System.Web.Services;
using System.Web.UI.HtmlControls;
using System.Web.UI.WebControls;
using System.Data.SqlClient;
using System.Text;
public partial class Typing : System.Web.UI.Page
{
    static typing objTyping = new typing();
    private int PageSize = 45;
    DataTable dt;
    DataTable dt2;
    Category objCat = new Category();
    SubCat objSub = new SubCat();
    private static SqlConnection conn;
    private static SqlCommand command;
    SqlDataAdapter adp;
    static DataSet ds = null;
    pro objProd = new pro();
    static int id = 0;
    static int typeId = 0;
    static int pId;
    string url;
    string AV;
    int idx = 0;
    private object DeviceDetectorSettings;
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
            if ((RouteData.Values["Language"].ToString()) == "English-Typing-Test")
            {
                this.Title = "Learn English Typing Test Online | 2 minute | 5 minutes | 10 minutes";
                HtmlMeta tag = new HtmlMeta();
                tag.Name = "description";
                tag.Content = "Learn Advanced English Typing Test online with the best English typing tutor. Check your typing speed and improve keyword skills. Practice and complete your typing test training in 2 minute, 5 minutes and 10 minutes";
                Page.Header.Controls.Add(tag);
                
            }
            if ((RouteData.Values["Language"].ToString()) == "HindiMangalTyping")
            {
                this.Title = "Hindi Typing Test in Mangal Font | Practice and Test Typing Speed Online";
                HtmlMeta tag = new HtmlMeta();
                tag.Name = "description";
                tag.Content = "Learn Hindi Typing Test Online in mangal font with the best Hindi Typing Keyword and Software. Practice every day for at least 30 minutes and improve your Hindi typing test skills for SSC, Bank and other Gov. Job.";
                Page.Header.Controls.Add(tag);
                
            }
            if ((RouteData.Values["Language"].ToString()) == "HindiKrutiDevTyping")
            {
                this.Title = "Online Hindi Typing Test in Kruti Dev Font | Hindi Typing Tutor and WPM Test | 5 Minutes";
                HtmlMeta tag = new HtmlMeta();
                tag.Name = "description";
                tag.Content = "Learn Hindi Typing Test in Kruti Dev Font with best Hindi typing tutor and software. Practice Hindi typing wpm test every day for at least 30 minutes to get result.";
                Page.Header.Controls.Add(tag);
                
            }
        }
        string input = txtParaGraph.InnerText;
        data = input.Split(' ');
        txtTyping.Disabled = true;
        HotbindlistMarquee();
    }
    public void HotbindlistMarquee()
    {
        SqlConnection conn = Gloablclass1.GetConnection();
        command = new SqlCommand("procHotCat", conn);
        command.Parameters.Add("@Operation", SqlDbType.VarChar).Value = "SelectHotCatMarqueeViewList";
        command.CommandType = CommandType.StoredProcedure;
        adp = new SqlDataAdapter(command);
        ds = new DataSet();
        adp.Fill(ds);
        DataList3.DataSource = ds.Tables[0];
        DataList3.DataBind();
    }
    protected void lnkbtnHotDetailsMarquee_Click(object sender, EventArgs e)
    {
        LinkButton remove = (LinkButton)sender;
        DataListItem row = remove.NamingContainer as DataListItem;
        DataList dat = (DataList)row.FindControl("DataList3");
        HiddenField SId = (HiddenField)row.FindControl("hidHSId");
        HiddenField CId = (HiddenField)row.FindControl("hidHCId");
        LinkButton title = (LinkButton)row.FindControl("lnkbtnHotDetailsMarquee");
        SqlConnection conn = Gloablclass1.GetConnection();
        command = new SqlCommand("Sp_FetchSubCategoryHotDetailsOpen", conn);
        command.Parameters.Add("@HSId", SqlDbType.VarChar).Value = SId.Value;
        command.Parameters.Add("@HCId", SqlDbType.VarChar).Value = CId.Value;
        command.CommandType = CommandType.StoredProcedure;
        adp = new SqlDataAdapter(command);
        dt = new DataTable();
        adp.Fill(dt);
        string strurl = string.Empty;
        StringBuilder sb = new StringBuilder();
        foreach (DataRow s in dt.Rows)
        {
            HiddenField HidAV = (HiddenField)row.FindControl("hidHAvaration");
            if (HidAV.Value == "NU" || HidAV.Value == "HNU")
            {
                HidAV.Value = "NewUpdates";
            }
            else if (HidAV.Value == "AC" || HidAV.Value == "HAC")
            {
                HidAV.Value = "AdmitCard";
            }
            else if (HidAV.Value == "RS" || HidAV.Value == "HRS")
            {
                HidAV.Value = "Result";
            }
            strurl = string.Format("../{0}/{1}/{2}", HidAV.Value, title.Text.Replace(" ", "-"), SId.Value);
        }
        Response.Redirect(strurl);
    }
    private static int g = 0;
    string[] data;
    [WebMethod]
    public static string fetchTypingPara(string lang, string type)
    {
        DataTable dt = new DataTable();
        string typeUser = type == "1" ? "For Beginners" : "For Advance";
        dt = objTyping.fetchTypingPara(lang, typeUser);
        System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
        List<Dictionary<string, object>> rows = new List<Dictionary<string, object>>();
        Dictionary<string, object> row;
        foreach (DataRow dr in dt.Rows)
        {
            row = new Dictionary<string, object>();
            foreach (DataColumn col in dt.Columns)
            {
                row.Add(col.ColumnName, dr[col]);
            }
            rows.Add(row);
        }
        return serializer.Serialize(rows);
    }
}