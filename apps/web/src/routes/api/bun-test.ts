import { createFileRoute } from "@tanstack/react-router";
import { CryptoHasher, hash } from "bun";

export const Route = createFileRoute("/api/bun-test")({
	server: {
		handlers: {
			GET: async () => {
				try {
					const h = hash("hello world");

					const sha = new CryptoHasher("sha256");
					sha.update("hello world");
					const digest = sha.digest("hex");

					return Response.json({
						ok: true,
						hash: h.toString(),
						sha256: digest,
					});
				} catch (error) {
					return Response.json(
						{
							ok: false,
							error: error instanceof Error ? error.message : String(error),
						},
						{ status: 500 },
					);
				}
			},
		},
	},
});
