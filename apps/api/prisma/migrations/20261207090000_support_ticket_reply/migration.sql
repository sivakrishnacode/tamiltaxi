-- A support ticket keeps the admin's message to the user (sent with a status change).
ALTER TABLE "SupportTicket" ADD COLUMN "reply" TEXT;
