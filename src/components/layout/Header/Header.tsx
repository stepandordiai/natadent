"use client";

import { useTranslations } from "next-intl";
import LngSelect from "@/components/common/LngSelect/LngSelect";
import { useState } from "react";
import Container from "@/components/Container/Container";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon";
import { EMAIL, TEL } from "@/lib/constants";
import pages from "@/data/pages.json";
import "./Header.scss";

const Header = () => {
	const t = useTranslations();
	const pathname = usePathname();

	const [isMenuActive, setIsMenuActive] = useState(false);
	const [menuDdExpanded, setMenuDdExpanded] = useState(false);
	const inactiveLink = "nav__link";
	const activeLink = "nav__link nav__link--active";

	const inactiveMenuDdLink = "menu__dd-link js-menu__link";
	const activeMenuDdLink = "menu__dd-link js-menu__link menu__link--active";

	function handleMenu() {
		setIsMenuActive((prev) => !prev);
	}

	const handleMenuDd = () => {
		setMenuDdExpanded((prev) => !prev);
	};

	const handleMenuOnLinkClick = () => {
		setIsMenuActive(false);
		setMenuDdExpanded(false);
	};

	return (
		<header className="header">
			<Container>
				<div className="header-top">
					<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
					<a href={`tel:${TEL}`}>{TEL}</a>
				</div>
				<div className="header-bottom">
					<Link className="header-bottom__logo" href="/">
						<img src="/logo/tooth.png" alt="" />
						<span>Natadent</span>
					</Link>
					<nav className="nav">
						{pages.map((page) => {
							return (
								<Link
									key={page.label}
									className={pathname === page.path ? activeLink : inactiveLink}
									href={page.path}
								>
									{t(page.label)}
								</Link>
							);
						})}
					</nav>
					<LngSelect />
					<button
						className="burger-btn__wrapper"
						onClick={handleMenu}
						aria-label={isMenuActive ? t("closeMenu") : t("openMenu")}
					>
						<span>menu</span>
						<span
							className={
								isMenuActive ? "burger-btn burger-btn--active" : "burger-btn"
							}
						>
							<span
								className={
									isMenuActive
										? "burger-btn__center-line burger-btn__center-line--active"
										: "burger-btn__center-line"
								}
							></span>
						</span>
					</button>
				</div>
				<div className={isMenuActive ? "menu menu--active" : "menu"}>
					<nav className="menu__nav">
						<ul className="menu-list">
							{pages.map((page) => {
								return (
									<li key={page.label} className="menu-item">
										<Link
											className={
												pathname === page.path ? activeLink : inactiveLink
											}
											href={page.path}
										>
											{t(page.label)}
										</Link>
									</li>
								);
							})}
						</ul>
						<div style={{ padding: "0 15px 15px" }}>
							<a
								onClick={() => setIsMenuActive(false)}
								className="link-btn"
								href="https://natadent.xdent.cz/wizard/clinic-selection"
								target="_blank"
							>
								<span>Objednat online</span>
								<span>
									<ArrowRightIcon />
								</span>
							</a>
						</div>
					</nav>
				</div>
			</Container>
		</header>
	);
};

export default Header;
