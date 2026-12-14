--!strict
--[[
	Monetisation catalogue. IDs are 0 until the founder creates the products in
	the Creator Dashboard; a 0 id disables the purchase everywhere (UI hides it,
	server rejects prompts). See docs/LAUNCH_STRATEGY.md §Monetisation.

	Policy: no paid random items, no paid luck, no paid power.
]]

return {
	DeveloperProducts = {
		-- Social gift: the whole server gets +50% coins for 3 minutes.
		PartyTreats = { productId = 0, displayName = "Party Treats", icon = "🎉", priceHintRobux = 49 },
	},
	GamePasses = {
		-- Cosmetic only: golden nameplate + crown hat.
		Supporter = { gamePassId = 0, displayName = "Supporter Crown", icon = "👑", priceHintRobux = 99 },
	},
}
