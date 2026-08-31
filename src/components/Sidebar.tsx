import { useState } from "react";
import { Link } from "react-router-dom";

import { ASSETS } from "../assets";
import { ASSET_SIZES } from "../config/assetSizes";
import { AssetIcon } from "./AssetIcon";
import { useInteractionFeedback } from "./InteractionFeedback";

const primaryItems = [
  { label: "Search", icon: ASSETS.icons.search },
  { label: "People", icon: ASSETS.icons.people },
  { label: "Company", icon: ASSETS.icons.company },
  { label: "Leaves and Attendance", icon: ASSETS.icons.leavesAttendance },
  { label: "Work", icon: ASSETS.icons.work },
  { label: "Analytics", icon: ASSETS.icons.analytics },
  { label: "Expenses", icon: ASSETS.icons.expenses },
  { label: "Documents", icon: ASSETS.icons.documents },
  { label: "Calendar", icon: ASSETS.icons.calendar },
];

const secondaryItems = ["Leave Balances", "Leave requests", "Public Holidays"];

export function Sidebar() {
  const [activePrimary, setActivePrimary] = useState("Leaves and Attendance");
  const [activeSecondary, setActiveSecondary] = useState("Leave Balances");
  const [notificationsUnread, setNotificationsUnread] = useState(true);
  const [tasksUnread, setTasksUnread] = useState(true);
  const [themePressed, setThemePressed] = useState(false);
  const [profilePressed, setProfilePressed] = useState(false);
  const { showNotice } = useInteractionFeedback();

  const selectPrimary = (label: string) => {
    setActivePrimary(label);
    if (label !== "Leaves and Attendance") {
      showNotice(`Раздел «${label}» выбран, но его страница не входит в тестовое задание.`);
    }
  };

  return (
    <aside className="sidebar" aria-label="Application navigation">
      <div className="icon-rail">
        <img
          className="brand-mark"
          src={ASSETS.images.shiftroomLogo}
          width={ASSET_SIZES.images.logo}
          height={ASSET_SIZES.images.logo}
          alt="Shiftroom"
        />

        <nav className="icon-navigation" aria-label="Primary navigation">
          {primaryItems.map((item) => (
              <button
                key={item.label}
                className={activePrimary === item.label ? "rail-button rail-button--active" : "rail-button"}
                type="button"
                aria-label={item.label}
                aria-pressed={activePrimary === item.label}
                onClick={() => selectPrimary(item.label)}
              >
                <AssetIcon src={item.icon} size={ASSET_SIZES.icons.rail} />
              </button>
          ))}
        </nav>

        <div className="rail-footer">
          <button
            className="rail-button rail-button--notice"
            type="button"
            aria-label="Notifications"
            onClick={() => {
              setNotificationsUnread(false);
              showNotice("Уведомления отмечены как просмотренные.");
            }}
          >
            <AssetIcon src={ASSETS.icons.notifications} size={ASSET_SIZES.icons.rail} />
            {notificationsUnread ? <span className="notice-dot" /> : null}
          </button>
          <button
            className="rail-button rail-button--notice"
            type="button"
            aria-label="Tasks"
            onClick={() => {
              setTasksUnread(false);
              showNotice("Задачи отмечены как просмотренные.");
            }}
          >
            <AssetIcon src={ASSETS.icons.tasks} size={ASSET_SIZES.icons.rail} />
            {tasksUnread ? <span className="notice-dot" /> : null}
          </button>
          <button
            className={themePressed ? "theme-button control--pressed" : "theme-button"}
            type="button"
            aria-label="Theme"
            aria-pressed={themePressed}
            onClick={() => {
              setThemePressed((current) => !current);
              showNotice("Переключатель темы выбран. Тёмная тема отсутствует в предоставленном макете.");
            }}
          >
            <AssetIcon src={ASSETS.icons.theme} size={ASSET_SIZES.icons.theme} />
          </button>
          <button
            className={profilePressed ? "profile-button control--pressed" : "profile-button"}
            type="button"
            aria-label="Profile"
            aria-pressed={profilePressed}
            onClick={() => {
              setProfilePressed((current) => !current);
              showNotice("Профиль выбран. Действия с аккаунтом не входят в тестовое задание.");
            }}
          >
            <img
              src={ASSETS.images.avatarPlaceholder}
              width={ASSET_SIZES.images.avatar}
              height={ASSET_SIZES.images.avatar}
              alt=""
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div className="section-navigation">
        <div className="section-navigation__title">Leaves<br />and Attendance</div>
        <nav className="section-navigation__links" aria-label="Leaves and attendance">
          {secondaryItems.map((item) =>
            item === "Leave Balances" ? (
              <Link
                key={item}
                className={activeSecondary === item ? "section-link section-link--active" : "section-link"}
                to="/leave-balances"
                onClick={() => {
                  setActiveSecondary(item);
                  setActivePrimary("Leaves and Attendance");
                }}
              >
                {item}
              </Link>
            ) : (
              <button
                key={item}
                className={activeSecondary === item ? "section-link section-link--active" : "section-link"}
                type="button"
                aria-pressed={activeSecondary === item}
                onClick={() => {
                  setActiveSecondary(item);
                  showNotice(`Раздел «${item}» выбран, но для него в макете нет отдельной страницы.`);
                }}
              >
                {item}
              </button>
            ),
          )}
        </nav>
      </div>
    </aside>
  );
}
