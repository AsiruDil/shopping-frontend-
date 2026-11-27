import { createClient } from "@supabase/supabase-js";

let url ="https://tevunufnwiwueaeggslh.supabase.co"
let key ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRldnVudWZud2l3dWVhZWdnc2xoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MzIwMzksImV4cCI6MjExMTMwODAzOX0.SKbTLrxtojN2z0khtbJ4IfxUInS_sKGQa-vVc77AVdo";
	
const supabase = createClient(url, key);

export default function uploadMedia(file) {
	return new Promise((resolve, reject) => {
		if (file == null) {
			reject("No file selected");
		} else {
			const timeStamp = new Date().getTime();
			const fileName = timeStamp + "_" + file.name;

			supabase.storage
				.from("images").upload(fileName, file, {
					upsert: false,
					cacheControl: "3600",
				}).then(() => {

					const publicUrl = supabase.storage
						.from("images")
						.getPublicUrl(fileName).data.publicUrl;

					resolve(publicUrl);
				})
				.catch((error) => {
					reject(error);
				});
		}
	});
}
