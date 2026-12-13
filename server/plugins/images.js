const ORIGINAL =
	/(https:\/\/res\.cloudinary\.com\/[^/"]+\/image\/upload\/)(v\d+\/)/g;

export default defineNitroPlugin((nitroApp) => {
	nitroApp.hooks.hook("beforeResponse", (event, response) => {
		if (event.method !== "GET" || !event.path.startsWith("/api/")) return;
		if (!response.body || typeof response.body !== "object") return;

		const json = JSON.stringify(response.body);
		if (!json.includes("res.cloudinary.com")) return;

		response.body = JSON.parse(
			json.replace(ORIGINAL, "$1f_auto,q_auto,c_limit,w_1600/$2"),
		);
	});
});
