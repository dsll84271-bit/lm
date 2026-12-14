--!strict
--[[
	Idempotency ledger for developer-product receipts. A PurchaseId that is in
	the ledger has already been granted and must not be granted again, even if
	Roblox re-delivers the receipt (e.g. after a server crash before the
	PurchaseGranted acknowledgement).
]]

export type Entry = { id: string, t: number }

local Receipts = {}

function Receipts.has(ledger: { Entry }, purchaseId: string): boolean
	for _, entry in ledger do
		if entry.id == purchaseId then
			return true
		end
	end
	return false
end

-- Appends and trims to the newest `max` entries.
function Receipts.record(ledger: { Entry }, purchaseId: string, now: number, max: number)
	table.insert(ledger, { id = purchaseId, t = now })
	while #ledger > max do
		table.remove(ledger, 1)
	end
end

return Receipts
