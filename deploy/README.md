# deploy

OpenTofu root for the edge tunnel: a Cloudflare tunnel with `containers.subzerodev.com` (Portainer, port 9000 on `portainer-edge`, the network Portainer's own Compose file creates for this connector), and a Portainer Git stack with one `cloudflared` container (`docker-compose.yml`). It takes more hosts as lines in `routes` (`main.tf`). State: R2 bucket `subzerodev-tofu-state`, key `apps/edge.tfstate`, encrypted. Run everything through `deploy/tofu.ps1`.

Cloudflare Access stays in front of `containers.subzerodev.com`: it runs at the Cloudflare edge, whatever the hostname points to. Portainer itself is not managed here: it keeps running from `/srv/portainer`.

## First adoption

Applying through Portainer's own hostname has an ordering hazard: if the DNS record flips before the connector runs, OpenTofu loses its own way to Portainer. So apply in two steps:

1. `./deploy/tofu.ps1 apply '-target=module.app.portainer_stack.this'` creates the tunnel and the stack. The old route still works, so Portainer stays reachable.
2. Check the `edge-cloudflared` container is running and connected, then `./deploy/tofu.ps1 apply` repoints the DNS record.
3. A second `plan` shows no changes.

If Portainer cannot be reached after step 2, set the `containers` record back to a proxied CNAME to `subzerodev.com` in the Cloudflare dashboard.
