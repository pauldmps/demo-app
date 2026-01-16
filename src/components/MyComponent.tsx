import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import CookieOutlinedIcon from "@mui/icons-material/CookieOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import SyncOutlinedIcon from "@mui/icons-material/SyncOutlined";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import PrivacyTipOutlinedIcon from "@mui/icons-material/PrivacyTipOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import TipsAndUpdatesOutlinedIcon from "@mui/icons-material/TipsAndUpdatesOutlined";

const accountSettingsItems = [
  {
    id: "change-language",
    title: "Change Language",
    icon: <LanguageOutlinedIcon />,
  },
  {
    id: "change-email",
    title: "Change Email",
    icon: <EmailOutlinedIcon />,
  },
  {
    id: "change-password",
    title: "Change Password",
    icon: <SyncOutlinedIcon />,
  },
  {
    id: "delete-account",
    title: "Delete Adecco App Account",
    icon: <DeleteForeverOutlinedIcon />,
  },
  {
    id: "two-step-verification",
    title: "2-Step Verification",
    icon: <VerifiedUserOutlinedIcon />,
  },
];

const notificationSettingsItems = [
  {
    id: "notification-preferences",
    title: "Notification Preferences",
    icon: <NotificationsOutlinedIcon />,
  },
  {
    id: "marketing-communication",
    title: "Marketing Communication",
    icon: <EmailOutlinedIcon />,
  },
];

const privacySettingsItems = [
  {
    id: "privacy-notices",
    title: "Privacy Notice(s)",
    icon: <PrivacyTipOutlinedIcon />,
  },
  {
    id: "terms-of-use",
    title: "Terms of Use",
    icon: <ArticleOutlinedIcon />,
  },
  {
    id: "cookie-settings",
    title: "Cookie Settings",
    icon: <CookieOutlinedIcon />,
  },
];

const helpItems = [
  {
    id: "contact-us",
    title: "Contact Us",
    icon: <ForumOutlinedIcon />,
  },
  {
    id: "show-tips",
    title: "Show Tips",
    icon: <TipsAndUpdatesOutlinedIcon />,
  },
];

const MyComponent = () => {
  return (
    <div className="ml-32 mt-32 flex flex-col gap-8 w-fit">
      <div className="flex flex-col">
        <h2 className="uppercase text-[#5C6573] text-sm font-medium">
          Account Settings
        </h2>
        {accountSettingsItems.map((item) => (
          <div key={item.id} className="flex gap-2 items-center border-b-[#ebebee] py-3 px-2 hover:bg-gray-200 hover:rounded-xl not-last:border-b">
            {item.icon}
            <span>{item.title}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col">
        <h2 className="uppercase text-[#5C6573] text-sm font-medium">
          Notification Settings
        </h2>
        {notificationSettingsItems.map((item) => (
          <div key={item.id} className="flex gap-2 items-center border-b border-b-[#ebebee] py-3">
            {item.icon}
            <span>{item.title}</span>
          </div>
        ))}
      </div>
     <div className="flex flex-col">
        <h2 className="uppercase text-[#5C6573] text-sm font-medium">
          Privacy Settings
        </h2>
        {privacySettingsItems.map((item) => (
          <div key={item.id} className="flex gap-2 items-center border-b border-b-[#ebebee] py-3">
            {item.icon}
            <span>{item.title}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col">
        <h2 className="uppercase text-[#5C6573] text-sm font-medium">Help</h2>
        {helpItems.map((item) => (
          <div key={item.id} className="flex gap-2 items-center border-b border-b-[#ebebee] py-3">
            {item.icon}
            <span>{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyComponent;
