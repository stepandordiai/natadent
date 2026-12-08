"use client";

import { useEffect, useState } from "react";
import Loading from "@/app/loading";

const PageLoader = ({ children }: { children: React.ReactNode }) => {
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => {
			setLoading(false);
		}, 2000);

		return () => clearTimeout(timer);
	}, []);

	return (
		<>
			{loading && <Loading />}
			<div className={loading ? "wrapper wrapper--hidden" : "wrapper"}>
				{children}
			</div>
		</>
	);
};

export default PageLoader;
